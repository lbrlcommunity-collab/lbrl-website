import { tattooServices } from '../lib/tattooServices'
import { studio } from '../lib/studioPolicies'

export default function sitemap() {
  return [
    {url:studio.url+'/',changeFrequency:'monthly',priority:1},
    {url:studio.url+'/booking',changeFrequency:'monthly',priority:0.9},
    ...tattooServices.map(({slug})=>({url:studio.url+'/tattoos/'+slug,changeFrequency:'monthly',priority:0.8})),
  ]
}
