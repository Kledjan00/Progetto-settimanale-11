import { fireEvent, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { creaBrano, disegnaApp, rispostaDeezer } from './aiuti'

// il secondo brano non ha l'anteprima, quindi non si può ascoltare
const brani = [creaBrano(1, 'Uno'), creaBrano(2, 'Due', 'Queen', ''), creaBrano(3, 'Tre'), creaBrano(4, 'Quattro')]

const apriRicerca = async () => {
  vi.stubGlobal('fetch', vi.fn(() => Promise.resolve(rispostaDeezer(brani))))
  const store = disegnaApp('/search?q=queen')
  await screen.findByText('Uno')
  return store
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('Player', () => {
  it('il play su un brano crea la coda senza i brani senza anteprima', async () => {
    const store = await apriRicerca()

    expect(screen.queryByLabelText('Riproduci Due')).not.toBeInTheDocument()
    fireEvent.click(screen.getByLabelText('Riproduci Tre'))

    const { coda, indice, inRiproduzione } = store.getState().player
    expect(coda.map((brano) => brano.title)).toEqual(['Uno', 'Tre', 'Quattro'])
    expect(indice).toBe(1)
    expect(inRiproduzione).toBe(true)
  })

  it('il brano che parte finisce tra i recenti', async () => {
    const store = await apriRicerca()

    fireEvent.click(screen.getByLabelText('Riproduci Uno'))

    expect(store.getState().recenti.contenuto.map((brano) => brano.title)).toEqual(['Uno'])
  })

  it('il tasto della scheda mette in pausa il brano che sta suonando', async () => {
    const store = await apriRicerca()

    fireEvent.click(screen.getByLabelText('Riproduci Uno'))
    fireEvent.click(screen.getByLabelText('Metti in pausa'))

    expect(store.getState().player.inRiproduzione).toBe(false)
  })

  it('avanti passa al brano dopo, e sull\'ultimo si disattiva', async () => {
    const store = await apriRicerca()

    fireEvent.click(screen.getByLabelText('Riproduci Uno'))
    fireEvent.click(screen.getByLabelText('Successivo'))
    expect(store.getState().player.indice).toBe(1)

    fireEvent.click(screen.getByLabelText('Successivo'))
    expect(store.getState().player.indice).toBe(2)
    expect(screen.getByLabelText('Successivo')).toBeDisabled()
  })

  it('indietro riporta al brano prima', async () => {
    const store = await apriRicerca()

    fireEvent.click(screen.getByLabelText('Riproduci Tre'))
    fireEvent.click(screen.getByLabelText('Precedente'))

    expect(store.getState().player.indice).toBe(0)
  })

  it('quando un brano finisce parte il prossimo', async () => {
    const store = await apriRicerca()

    fireEvent.click(screen.getByLabelText('Riproduci Uno'))
    fireEvent.ended(document.querySelector('audio'))

    expect(store.getState().player.indice).toBe(1)
    expect(store.getState().player.inRiproduzione).toBe(true)
  })

  it('finita la coda il player si ferma, con "ripeti" ricomincia', async () => {
    const store = await apriRicerca()

    fireEvent.click(screen.getByLabelText('Riproduci Quattro'))
    fireEvent.ended(document.querySelector('audio'))
    expect(store.getState().player.inRiproduzione).toBe(false)

    fireEvent.click(screen.getByLabelText('Ripeti la coda'))
    fireEvent.click(screen.getByLabelText('Play'))
    fireEvent.ended(document.querySelector('audio'))
    expect(store.getState().player.indice).toBe(0)
    expect(store.getState().player.inRiproduzione).toBe(true)
  })
})
