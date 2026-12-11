import { studio } from '../lib/studioPolicies'

export default function robots() {
  return {
    rules: [{userAgent:'*', allow:'/'}],
    sitemap: [studio.url+'/sitemap.xml', studio.url+'/image-sitemap.xml'],
  }
}
