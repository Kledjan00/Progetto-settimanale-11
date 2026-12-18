import { fireEvent, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import { disegnaApp } from './aiuti'

const attributoTema = () => document.documentElement.getAttribute('data-bs-theme')

// la barra laterale e quella in alto hanno un tasto ciascuna: uso il primo
const tastoTema = (nome) => screen.getAllByRole('button', { name: nome })[0]

beforeEach(() => {
  localStorage.clear()
})

describe('tema chiaro e scuro', () => {
  it('di partenza il tema è scuro', () => {
    disegnaApp('/')

    expect(attributoTema()).toBe('dark')
    expect(tastoTema('Tema chiaro')).toBeInTheDocument()
  })

  it('il tasto passa al tema chiaro e lo salva', () => {
    disegnaApp('/')

    fireEvent.click(tastoTema('Tema chiaro'))

    expect(attributoTema()).toBe('light')
    expect(localStorage.getItem('spotify-tema')).toBe('chiaro')
    expect(tastoTema('Tema scuro')).toBeInTheDocument()
  })

  it('un secondo clic torna al tema scuro', () => {
    disegnaApp('/')

    fireEvent.click(tastoTema('Tema chiaro'))
    fireEvent.click(tastoTema('Tema scuro'))

    expect(attributoTema()).toBe('dark')
    expect(localStorage.getItem('spotify-tema')).toBe('scuro')
  })

  it('riparte dal tema che era stato scelto', () => {
    localStorage.setItem('spotify-tema', 'chiaro')
    disegnaApp('/')

    expect(attributoTema()).toBe('light')
  })
})
