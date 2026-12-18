import { fireEvent, render, screen } from '@testing-library/react'
import { Provider } from 'react-redux'
import { describe, expect, it } from 'vitest'
import BottoneCuore from '../componenti/BottoneCuore'
import { creaBrano, creaStore } from './aiuti'

const brano = creaBrano(1, 'Uno')

const disegna = (store) =>
  render(
    <Provider store={store}>
      <BottoneCuore brano={brano} />
    </Provider>,
  )

describe('BottoneCuore', () => {
  it('con un clic aggiunge il brano ai preferiti', () => {
    const store = creaStore()
    disegna(store)

    fireEvent.click(screen.getByLabelText('Aggiungi ai preferiti'))

    expect(store.getState().preferiti.contenuto).toHaveLength(1)
    expect(screen.getByLabelText('Togli dai preferiti')).toBeInTheDocument()
  })

  it('con un secondo clic lo toglie', () => {
    const store = creaStore({ preferiti: { contenuto: [brano] } })
    disegna(store)

    fireEvent.click(screen.getByLabelText('Togli dai preferiti'))

    expect(store.getState().preferiti.contenuto).toHaveLength(0)
  })
})
