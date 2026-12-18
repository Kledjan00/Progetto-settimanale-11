import { describe, expect, it } from 'vitest'
import { riproduci } from '../redux/playerSlice'
import reducer from '../redux/recentiSlice'
import { creaBrano } from './aiuti'

const coda = Array.from({ length: 10 }, (_, i) => creaBrano(i + 1, `Brano ${i + 1}`))

// simulo quello che succede quando parte il brano numero "indice"
const ascolta = (stato, indice) => reducer(stato, riproduci({ coda, indice }))

describe('recentiSlice', () => {
  it('quando parte un brano finisce tra i recenti', () => {
    const stato = ascolta(undefined, 0)
    expect(stato.contenuto.map((brano) => brano.id)).toEqual([1])
  })

  it('l\'ultimo ascoltato è il primo', () => {
    let stato = ascolta(undefined, 0)
    stato = ascolta(stato, 1)
    expect(stato.contenuto.map((brano) => brano.id)).toEqual([2, 1])
  })

  it('un brano riascoltato non compare due volte, va in cima', () => {
    let stato = ascolta(undefined, 0)
    stato = ascolta(stato, 1)
    stato = ascolta(stato, 0)
    expect(stato.contenuto.map((brano) => brano.id)).toEqual([1, 2])
  })

  it('tiene solo gli ultimi 8', () => {
    let stato = undefined
    for (let i = 0; i < 10; i++) {
      stato = ascolta(stato, i)
    }
    expect(stato.contenuto).toHaveLength(8)
    expect(stato.contenuto[0].id).toBe(10)
  })
})
