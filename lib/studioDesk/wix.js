import 'server-only'
import { studioSiteId } from './settings'

const base = 'https://www.wixapis.com'
const pageSize = 25

export function canReadContacts() {
  return Boolean(process.env.LBRL_WIX_READ_KEY && process.env.LBRL_DESK_ACCESS_SECRET?.length >= 32)
}

export async function listContacts(offset, search) {
  const query = { paging: { limit: pageSize, offset }, sort: [{ fieldName: 'info.name.last', order: 'ASC' }] }
  if (search) {
    query.filter = { $or: ['info.name.first', 'info.name.last', 'primaryInfo.email'].map(field => ({
      [field]: { $startsWith: search },
    })) }
  }
  const response = await fetch(base + '/contacts/v4/contacts/query', {
    method: 'POST',
    headers: {
      Authorization: process.env.LBRL_WIX_READ_KEY,
      'wix-site-id': studioSiteId,
      'Content-Type': 'application/json',
    },
    cache: 'no-store',
    redirect: 'error',
    signal: AbortSignal.timeout(8000),
    body: JSON.stringify({ query, fieldsets: ['BASIC'] }),
  })
  if (!response.ok) throw new Error('Wix read unavailable')
  const payload = await response.json()
  if (!Array.isArray(payload.contacts)) throw new Error('Unexpected Wix response')
  const contacts = payload.contacts.map(contact => ({
    id: contact.id,
    name: [contact.info?.name?.first, contact.info?.name?.last].filter(Boolean).join(' ') || 'Unnamed contact',
    email: contact.primaryInfo?.email || '',
  }))
  const total = payload.pagingMetadata?.total ?? payload.metadata?.total
  return {
    contacts,
    nextOffset: (Number.isInteger(total) ? offset + contacts.length < total : contacts.length === pageSize)
      ? offset + pageSize : null,
  }
}

// Look up existing threads only. Looking up a contact with Wix's get-or-create
// operation could create a new thread just by browsing the directory.
export async function readThread(conversationId, cursor) {
  const url = new URL('/inbox/v2/messages', base)
  url.searchParams.set('conversationId', conversationId)
  url.searchParams.set('visibility', 'BUSINESS_AND_PARTICIPANT')
  url.searchParams.set('paging.limit', '30')
  if (cursor) url.searchParams.set('paging.cursor', cursor)
  const response = await fetch(url, {
    headers: { Authorization: process.env.LBRL_WIX_READ_KEY, 'wix-site-id': studioSiteId },
    cache: 'no-store', redirect: 'error', signal: AbortSignal.timeout(8000),
  })
  if (!response.ok) throw new Error('Wix read unavailable')
  const payload = await response.json()
  if (!Array.isArray(payload.messages)) throw new Error('Unexpected Wix response')
  return {
    messages: payload.messages.map(message => ({
      id: message.id,
      date: message.createdDate,
      fromStudio: message.direction === 'BUSINESS_TO_PARTICIPANT',
      text: message.content?.basic?.items?.map(item => item.text).filter(Boolean).join('\n') ||
        message.content?.previewText || 'Abre el original en Wix para ver este contenido.',
    })),
    nextCursor: payload.pagingMetadata?.cursors?.next || null,
  }
}
