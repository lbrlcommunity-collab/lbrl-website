import { NextResponse } from 'next/server'
import { isDeskPreview } from '../../../lib/studioDesk/settings'
import { cookieName, issueSession, sessionSeconds, validPassword, validSession } from '../../../lib/studioDesk/session'
import { canReadContacts, listContacts, readThread } from '../../../lib/studioDesk/wix'

import { hasTestInbox, testHistory, sendTestReply } from '../../../lib/studioDesk/testInbox'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

function result(data, status = 200) {
  return NextResponse.json(data, { status, headers: {
    'Cache-Control': 'private, no-store, max-age=0',
    'Vary': 'Cookie',
    'Referrer-Policy': 'no-referrer',
    'X-Robots-Tag': 'noindex, nofollow, noarchive',
  } })
}

export async function POST(request) {
  if (!isDeskPreview()) return result({ error: 'Unavailable' }, 404)
  const origin = request.headers.get('origin')
  const host = request.headers.get('host')
  const local = !process.env.VERCEL && /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host || '')
  const expected = (local ? 'http://' : 'https://') + host
  if (!host || origin !== expected ||
      request.headers.get('sec-fetch-site') === 'cross-site' ||
      request.headers.get('content-type')?.split(';')[0] !== 'application/json') {
    return result({ error: 'Request not accepted' }, 403)
  }
  const stream = request.body?.getReader()
  if (!stream) return result({ error: 'Invalid request' }, 400)
  const chunks = []
  let size = 0
  let input
  try {
    for (;;) {
      const { done, value } = await stream.read()
      if (done) break
      size += value.length
      if (size > 20000) { await stream.cancel(); return result({ error: 'Request too large' }, 413) }
      chunks.push(Buffer.from(value))
    }
    input = JSON.parse(Buffer.concat(chunks).toString('utf8'))
  } catch { return result({ error: 'Invalid request' }, 400) }
  if (!input || typeof input !== 'object') return result({ error: 'Invalid request' }, 400)
  const cookie = { httpOnly: true, secure: true, sameSite: 'strict', path: '/' }
  if (input.action === 'lock') {
    const response = result({ locked: true })
    response.cookies.set(cookieName, '', { ...cookie, maxAge: 0 })
    return response
  }
  if (!canReadContacts() && !hasTestInbox()) return result({ error: 'Directory connection not configured. Open Wix to view the original.' }, 503)
  if (input.action === 'unlock') {
    if (!validPassword(input.password)) return result({ error: 'Access denied' }, 401)
    const response = result({ unlocked: true })
    response.cookies.set(cookieName, issueSession(), { ...cookie, maxAge: sessionSeconds })
    return response
  }
  if (!validSession(request.cookies.get(cookieName)?.value)) return result({ error: 'Unlock the directory to continue.' }, 401)
  if (input.action === 'test-history' || input.action === 'test-reply') {
    if (!hasTestInbox()) return result({ error: 'La bandeja de pruebas no está conectada.' }, 503)
    try {
      if (input.action === 'test-history') return result({messages: await testHistory()})
      if (typeof input.operationId !== 'string' || !/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i.test(input.operationId) ||
          typeof input.text !== 'string' || !input.text.trim() || input.text.length > 2000) return result({error:'Revisa el mensaje.'}, 400)
      const {status, ...reply} = await sendTestReply(input.operationId, input.text.trim())
      return result(reply, status)
    } catch { return result({ error: 'Wix no confirmó la operación. Consulta el hilo antes de otro envío.' }, 502) }
  }
  if (!canReadContacts()) return result({ error: 'Lectura del estudio no configurada.' }, 503)
  if (input.action === 'thread') {
    const { conversationId, cursor = '' } = input
    if (typeof conversationId !== 'string' || !/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(conversationId) ||
        typeof cursor !== 'string' || cursor.length > 16000) return result({ error: 'Identificador o página no válidos.' }, 400)
    try { return result(await readThread(conversationId, cursor)) }
    catch { return result({ error: 'No se pudo leer el hilo. Puedes abrir la bandeja original en Wix.' }, 502) }
  }
  if (input.action !== 'contacts') return result({ error: 'Unknown action' }, 400)
  const { offset = 0, search = '' } = input
  if (!Number.isSafeInteger(offset) || offset < 0 || offset % 25 !== 0 || typeof search !== 'string' || search.length > 100) return result({ error: 'Invalid search' }, 400)
  try {
    return result(await listContacts(offset, search.trim()))
  } catch {
    return result({ error: 'Wix could not return this page. Your saved contacts are still in Wix.' }, 502)
  }
}
