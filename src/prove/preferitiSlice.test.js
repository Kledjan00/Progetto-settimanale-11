import { describe, expect, it } from 'vitest'
import reducer, {
  aggiungiPreferito,
  rimuoviPreferito,
  svuotaPreferiti,
} from '../redux/preferitiSlice'
import { creaBrano } from './aiuti'

describe('preferitiSlice', () => {
  it('parte vuoto', () => {
    expect(reducer(undefined, { type: 'inizio' }).contenuto).toEqual([])
  })

  it('aggiunge un brano', () => {
    const stato = reducer(undefined, aggiungiPreferito(creaBrano(1, 'Uno')))
    expect(stato.contenuto).toHaveLength(1)
    expect(stato.contenuto[0].title).toBe('Uno')
  })

  it('non aggiunge due volte lo stesso brano', () => {
    let stato = reducer(undefined, aggiungiPreferito(creaBrano(1, 'Uno')))
    stato = reducer(stato, aggiungiPreferito(creaBrano(1, 'Uno')))
    expect(stato.contenuto).toHaveLength(1)
  })

  it('toglie un brano dall\'id', () => {
    let stato = reducer(undefined, aggiungiPreferito(creaBrano(1, 'Uno')))
    stato = reducer(stato, aggiungiPreferito(creaBrano(2, 'Due')))
    stato = reducer(stato, rimuoviPreferito(1))
    expect(stato.contenuto.map((brano) => brano.id)).toEqual([2])
  })

  it('svuota tutto', () => {
    let stato = reducer(undefined, aggiungiPreferito(creaBrano(1, 'Uno')))
    stato = reducer(stato, svuotaPreferiti())
    expect(stato.contenuto).toEqual([])
  })
})
