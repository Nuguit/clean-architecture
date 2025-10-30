
export type Health = {
  status: 'ok'
  now: number
}

export function health(): Health {
  return { status: 'ok', now: Date.now() }
}

export default health
