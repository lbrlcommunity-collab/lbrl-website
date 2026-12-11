import { tattooServices } from '../lib/tattooServices'
import { artistPath, workGalleries } from '../lib/workGalleries'
import { studio } from '../lib/studioPolicies'

export default function sitemap() {
  const paths = ['/', '/booking', artistPath, '/work',
    ...workGalleries.map(({slug}) => '/work/'+slug),
    ...tattooServices.map(({slug}) => '/tattoos/'+slug),
  ]
  return paths.map(path => ({url:studio.url+path}))
}
