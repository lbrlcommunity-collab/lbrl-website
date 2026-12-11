import 'server-only'
import { studioSiteId } from './settings'

const uuid = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i

export function hasTestInbox() {
  const { LBRL_TEST_WIX_SITE: site, LBRL_TEST_WIX_THREAD: thread, LBRL_TEST_WIX_KEY: key } = process.env
  return Boolean(key && uuid.test(site || '') && uuid.test(thread || '') &&
    site.toLowerCase() !== studioSiteId && process.env.LBRL_DESK_ACCESS_SECRET?.length >= 32)
}

async function testWix(path, body) {
  if (!hasTestInbox()) throw new Error('Test inbox is disabled')
  return fetch('https://www.wixapis.com' + path, {
    method: body ? 'POST' : 'GET', cache: 'no-store', redirect: 'error', signal: AbortSignal.timeout(8000),
    headers: {
      Authorization: process.env.LBRL_TEST_WIX_KEY,
      'wix-site-id': process.env.LBRL_TEST_WIX_SITE,
      'Content-Type': 'application/json',
    },
    body: body ? JSON.stringify(body) : undefined,
  })
}

export async function testHistory() {
  const query = new URLSearchParams({conversationId: process.env.LBRL_TEST_WIX_THREAD, visibility: 'BUSINESS_AND_PARTICIPANT', 'paging.limit':'30'})
  const res = await testWix('/inbox/v2/messages?' + query)
  if (!res.ok) throw new Error('Test thread inaccessible')
  const data = await res.json()
  if (!Array.isArray(data.messages)) throw new Error('Unexpected test thread')
  return data.messages.map(m=>({id:m.id, text:m.content?.previewText || m.content?.basic?.items?.map(i=>i.text).filter(Boolean).join(' ') || 'Adjunto', fromStudio:m.direction==='BUSINESS_TO_PARTICIPANT'}))
}

export async function sendTestReply(id, text) {
  // Wix Insert fails for an existing item ID. Reserve first, so concurrent clicks,
  // HTTP retries and a timeout after dispatch cannot send the same operation twice.
  const claim = await testWix('/wix-data/v2/items', {
    dataCollectionId: 'LbrlTestDispatches', dataItem: { id, data: { title: 'Test reply' } },
  })
  if (!claim.ok) return { status: 409, error: 'No se pudo reservar el envío. Revisa el hilo antes de intentarlo de nuevo.' }
  const reply = await testWix('/inbox/v2/messages', {
    conversationId: process.env.LBRL_TEST_WIX_THREAD, sendAs: 'CALLER', sendNotifications: false,
    message: { direction: 'BUSINESS_TO_PARTICIPANT', visibility: 'BUSINESS_AND_PARTICIPANT',
      sourceChannel: 'CHAT', targetChannels: ['CHAT'], content: { basic: { items: [{ text }] } } },
  })
  if (!reply.ok) return { status: 502, error: 'Wix no confirmó el envío. Revisa el hilo de prueba.' }
  const response = await reply.json()
  if (!response.message?.id) return { status: 502, error: 'Wix no devolvió un comprobante. Revisa el hilo de prueba.' }
  return { status: 200, messageId: response.message.id }
}
