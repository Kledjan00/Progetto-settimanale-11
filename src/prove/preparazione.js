import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach, vi } from 'vitest'

// il finto browser (jsdom) non sa suonare l'audio: play e pause li fingiamo noi
window.HTMLMediaElement.prototype.play = vi.fn(() => Promise.resolve())
window.HTMLMediaElement.prototype.pause = vi.fn()

// dopo ogni test tolgo dalla pagina quello che avevo disegnato
afterEach(() => {
  cleanup()
})
