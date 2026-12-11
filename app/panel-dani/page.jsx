import { notFound } from 'next/navigation'
import { deskLinks, isDeskPreview } from '../../lib/studioDesk/settings'
import { canReadContacts } from '../../lib/studioDesk/wix'
import { cookies } from 'next/headers'
import { cookieName, validSession } from '../../lib/studioDesk/session'
import { hasTestInbox } from '../../lib/studioDesk/testInbox'
import Desk from './Desk'
import './desk.css'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Daniel Liberal · Studio desk', robots: { index: false, follow: false, noarchive: true }, referrer: 'no-referrer' }

export default function DeskPage() {
  if (!isDeskPreview()) notFound()
  return <Desk links={deskLinks} directoryConfigured={canReadContacts()} testConfigured={hasTestInbox()} initialAccess={validSession(cookies().get(cookieName)?.value)} />
}
