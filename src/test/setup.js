import '@testing-library/jest-dom/vitest'
import { afterEach, beforeEach, vi } from 'vitest'
import { cleanup } from '@testing-library/react'

beforeEach(() => {
  localStorage.clear()
  window.scrollTo = vi.fn()
  // products.json is a plain array, so mock fetch to return an array
  global.fetch = vi.fn(() =>
    Promise.resolve({ ok: true, json: () => Promise.resolve([]) })
  )
})

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})