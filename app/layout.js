import './globals.css'
import './premium.css'
export const metadata={
 metadataBase:new URL('https://www.lbrltattoos.com'),
 title:'LBRL Tattoo Studio | Custom Tattoos Vancouver WA',
 description:'Private custom tattoo studio in Vancouver, WA. Daniel Liberal specializes in Japanese-inspired, blackwork, ornamental, floral and large-scale Body Harmony designs. By appointment only.',
 authors:[{name:'Daniel Liberal',url:'https://www.lbrltattoos.com'}],creator:'Daniel Liberal',publisher:'LBRL Tattoo Studio',
 robots:{index:true,follow:true,googleBot:{'max-image-preview':'large'}},
 openGraph:{title:'LBRL Tattoo Studio | Custom Tattoos Vancouver WA',description:'Original tattoo art designed in harmony with your body.',siteName:'LBRL Tattoo Studio',locale:'en_US',type:'website',images:[{url:'/Tribal Logo.jpg',alt:'LBRL Tattoo Studio logo'}]},
 twitter:{card:'summary_large_image',title:'LBRL Tattoo Studio | Custom Tattoos Vancouver WA',description:'Original tattoo art designed in harmony with your body.',images:['/Tribal Logo.jpg']},
 verification:{google:['ArYpD1e2h-wSSrfa7MVjVn13znFx-hoVl_DOl0pgQrc','sPkWJasPQpZeqpNkBpstRvwe5hel_uzv7cam_ZVlsxQ']},
}
export default function RootLayout({children}){return <html lang="en"><head><link rel="preload" href="/fonts/cormorant-garamond.woff" as="font" type="font/woff" crossOrigin="anonymous" /></head><body><a href="#main-content" className="skip-link">Skip to content</a>{children}</body></html>}
