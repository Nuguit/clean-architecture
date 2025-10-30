import { describe, it, expect } from 'vitest'
import { health } from '../../src/shared/health.js'

describe('health', () => {
  it('returns status ok and numeric timestamp', () => {
    const h = health()
    expect(h.status).toBe('ok')
    expect(typeof h.now).toBe('number')
  })
})
