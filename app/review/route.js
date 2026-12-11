import { studio } from '../../lib/studioPolicies'

export function GET() {
  return new Response(null, {
    status: 307,
    headers: {
      Location: studio.writeReview,
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex',
    },
  })
}
