import { fireEvent, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { creaBrano, disegnaApp, rispostaDeezer } from './aiuti'

// al posto della vera fetch mettiamo una finta che risponde quello che vogliamo noi
const fingiFetch = (risposta) => {
  const finta = vi.fn(() => Promise.resolve(risposta))
  vi.stubGlobal('fetch', finta)
  return finta
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('pagina Artista', () => {
  it('mostra il caricamento e poi i brani dell\'artista', async () => {
    fingiFetch(rispostaDeezer([creaBrano(1, 'Bohemian Rhapsody'), creaBrano(2, 'Radio Ga Ga')]))
    disegnaApp('/artista/Queen')

    // finché la risposta non arriva c'è la rotella
    expect(screen.getByRole('status')).toBeInTheDocument()

    expect(await screen.findByText('Bohemian Rhapsody')).toBeInTheDocument()
    expect(screen.getByText('Radio Ga Ga')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Queen' })).toBeInTheDocument()
  })

  it('chiede a Deezer proprio quell\'artista', async () => {
    const finta = fingiFetch(rispostaDeezer([creaBrano(1, 'Uno', 'Pink Floyd')]))
    disegnaApp('/artista/Pink%20Floyd')

    await screen.findByText('Uno')
    // la fetch riceve una Request, l'indirizzo sta nella sua proprietà url
    expect(finta.mock.calls[0][0].url).toContain('/search?q=Pink%20Floyd')
  })

  it('tiene solo i brani di quell\'artista, non quelli degli altri', async () => {
    fingiFetch(rispostaDeezer([creaBrano(1, 'Suo', 'Queen'), creaBrano(2, 'Di un altro', 'Altri')]))
    disegnaApp('/artista/Queen')

    expect(await screen.findByText('Suo')).toBeInTheDocument()
    expect(screen.queryByText('Di un altro')).not.toBeInTheDocument()
  })

  it('Riproduci mette in coda i brani dell\'artista', async () => {
    fingiFetch(rispostaDeezer([creaBrano(1, 'Uno'), creaBrano(2, 'Due')]))
    const store = disegnaApp('/artista/Queen')

    await screen.findByText('Uno')
    fireEvent.click(screen.getByRole('button', { name: /Riproduci$/ }))

    expect(store.getState().player.coda.map((brano) => brano.title)).toEqual(['Uno', 'Due'])
    expect(store.getState().player.inRiproduzione).toBe(true)
  })

  it('se Deezer risponde con un errore lo scrive', async () => {
    fingiFetch(rispostaDeezer([], 500))
    disegnaApp('/artista/Queen')

    expect(await screen.findByRole('alert')).toHaveTextContent('Qualcosa è andato storto')
  })

  it('se non trova brani lo dice', async () => {
    fingiFetch(rispostaDeezer([]))
    disegnaApp('/artista/Sconosciuto')

    expect(await screen.findByText('Nessun brano trovato per questo artista.')).toBeInTheDocument()
  })

  it('il nome dell\'artista su una scheda porta alla sua pagina', async () => {
    fingiFetch(rispostaDeezer([creaBrano(1, 'Uno', 'Queen')]))
    disegnaApp('/search?q=queen')

    const link = await screen.findByRole('link', { name: 'Queen' })
    expect(link).toHaveAttribute('href', '/artista/Queen')
  })
})
