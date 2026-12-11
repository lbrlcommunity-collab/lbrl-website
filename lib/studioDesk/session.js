import 'server-only'
import { createHash, createHmac, randomBytes, timingSafeEqual } from 'node:crypto'

export const cookieName = '__Host-lbrl-desk'
export const sessionSeconds = 1800

function same(left, right) {
  const hash = input => createHash('sha256').update(input).digest()
  return timingSafeEqual(hash(left), hash(right))
}

export function validPassword(input) {
  const secret = process.env.LBRL_DESK_ACCESS_SECRET
  return Boolean(secret?.length >= 32 && typeof input === 'string' && same(input, secret))
}

function mac(value) {
  return createHmac('sha256', process.env.LBRL_DESK_ACCESS_SECRET).update('lbrl-desk-session:' + value).digest('hex')
}

export function issueSession() {
  const value = (Math.floor(Date.now() / 1000) + sessionSeconds) + '.' + randomBytes(24).toString('hex')
  return value + '.' + mac(value)
}

export function validSession(value) {
  if (!process.env.LBRL_DESK_ACCESS_SECRET || typeof value !== 'string' || value.length > 150) return false
  const match = /^(\d{10})\.([a-f0-9]{48})\.([a-f0-9]{64})$/.exec(value)
  if (!match) return false
  const now = Math.floor(Date.now() / 1000)
  return Number(match[1]) > now && Number(match[1]) <= now + sessionSeconds && same(match[3], mac(match[1] + '.' + match[2]))
}
