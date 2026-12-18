import { describe, expect, it } from 'vitest'
import { durataTotale, formattaDurata, ordinaBrani } from '../utili'
import { creaBrano } from './aiuti'

describe('formattaDurata', () => {
  it('scrive minuti e secondi', () => {
    expect(formattaDurata(225)).toBe('3:45')
  })

  it('mette lo zero ai secondi sotto il 10', () => {
    expect(formattaDurata(61)).toBe('1:01')
  })
})

describe('durataTotale', () => {
  it('sotto l\'ora scrive solo i minuti', () => {
    expect(durataTotale([creaBrano(1, 'Uno'), creaBrano(2, 'Due')])).toBe('6 min')
  })

  it('sopra l\'ora scrive ore e minuti', () => {
    const lungo = { ...creaBrano(1, 'Lungo'), duration: 3700 }
    expect(durataTotale([lungo])).toBe('1 h 1 min')
  })
})

describe('ordinaBrani', () => {
  const brani = [
    { ...creaBrano(1, 'Zeta'), duration: 300 },
    { ...creaBrano(2, 'Alfa'), duration: 100 },
    { ...creaBrano(3, 'Beta'), duration: 200 },
  ]

  it('rilevanza lascia l\'ordine com\'è', () => {
    expect(ordinaBrani(brani, 'rilevanza').map((brano) => brano.title)).toEqual(['Zeta', 'Alfa', 'Beta'])
  })

  it('per titolo, in ordine alfabetico', () => {
    expect(ordinaBrani(brani, 'titolo').map((brano) => brano.title)).toEqual(['Alfa', 'Beta', 'Zeta'])
  })

  it('per durata, dalla più corta', () => {
    expect(ordinaBrani(brani, 'durata').map((brano) => brano.duration)).toEqual([100, 200, 300])
  })

  it('non cambia l\'elenco di partenza', () => {
    ordinaBrani(brani, 'titolo')
    expect(brani[0].title).toBe('Zeta')
  })
})
