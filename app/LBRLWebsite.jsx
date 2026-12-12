'use client'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import PhotoArchive from './PhotoArchive'
import { SiteHeader,SiteFooter } from './SiteChrome'
import WelcomeIntro from './WelcomeIntro'
import StudioHero from './StudioHero'
import { PriceGrid,FAQList } from './StudioInfo'
import { studio,processSteps,depositPolicy,cancellationPolicy } from '../lib/studioPolicies'
import { portfolioItems,styleFilters } from '../lib/studioContent'
import { tattooServices } from '../lib/tattooServices'
const featuredNames = ["IMG_9844.jpeg","IMG_4430.webp","IMG_0735.webp","IMG_1222.jpeg","IMG_0536.jpeg","IMG_9404.png","IMG_0477.png","IMG_9450.jpeg"]
const featuredItems = featuredNames.map(name => portfolioItems.find(item => item.image.endsWith('/' + name))).filter(Boolean)
const orderedPortfolio = [...featuredItems, ...portfolioItems.filter(item => !featuredItems.includes(item))]
function HeadingWords({ title }) {
  // Keep real spaces for wrapping, selection and screen readers.
  return title.split(/( +)/).map((word, index) => word.trim() ? (
    <span key={index} className="heading-word" style={{'--word-delay': `${Math.min(index / 2, 6) * 55}ms`}}>{word}</span>
  ) : word)
}

function SectionTitle({number,label,title,children}){return <div className="section-heading"><p className="eyebrow marker"><span>{number}</span>{label}</p><h2><HeadingWords title={title}/></h2>{children&&<p className="body-copy">{children}</p>}</div>}
function StudioFilm() {
  const video = useRef(null)
  useEffect(() => {
    const film = video.current
    const poster = '/_next/image?url=%2FDani2.png&w=640&q=75'
    if (!window.IntersectionObserver) {
      film.poster = poster
      return
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      film.poster = poster
      observer.disconnect()
    }, { rootMargin: '350px' })
    observer.observe(film)
    return () => observer.disconnect()
  }, [])
  return <video ref={video} className="studio-video" controls playsInline preload="none" aria-label="LBRL studio video"><source src="/_users_355de36e-0a13-42b0-a4f8-690006e9848c_generated_0760b186-f9b7-45de-b081-c173128c2802_generated_video.mp4" type="video/mp4"/></video>
}
function Portfolio(){
 const [filter,setFilter]=useState('all'),[count,setCount]=useState(8)
 const items=filter==='all'?orderedPortfolio:orderedPortfolio.filter(x=>x.style===filter)
 return <section id="portfolio" className="section"><div className="shell"><SectionTitle number="01" label="Selected work" title="The body is the canvas.">An archive of original work. Japanese-inspired compositions, organic blackwork, ornamental forms and botanical detail.</SectionTitle><div className="between portfolio-tools"><div className="filters" role="group" aria-label="Filter tattoos by style">{styleFilters.map(x=><button key={x.value} className={'filter '+(filter===x.value?'active':'')} aria-pressed={filter===x.value} onClick={()=>{setFilter(x.value);setCount(8)}}>{x.label}</button>)}</div><span className="eyebrow" aria-live="polite">{items.length} photographs</span></div><PhotoArchive photos={items}><div className="gallery">{items.slice(0,count).map((x,index)=><a data-photo="" aria-haspopup="dialog" className="gallery-card" key={x.id} href={x.image} aria-label={'Enlarge '+x.alt}><Image sizes={index < 2
   ? '(max-width: 360px) calc(100vw - 40px), (max-width: 760px) calc(50vw - 25px), (max-width: 1500px) calc(44vw - 6px), 660px'
   : '(max-width: 360px) 90vw, (max-width: 760px) 45vw, (max-width: 1500px) 28vw, 420px'} src={x.image} alt={x.alt} loading="lazy" decoding="async" width="480" height="600"/><span className="gallery-label">{styleFilters.find(s=>s.value===x.style)?.label||x.style}<span aria-hidden="true">↗</span></span></a>)}</div></PhotoArchive><div className="between gallery-more"><a className="text-link" href="/work">Full tattoo portfolio by style ↗</a><span className="micro">{Math.min(count,items.length)} of {items.length} photographs</span>{count<items.length&&<button className="button outline" onClick={()=>setCount(n=>n+8)}>Explore more work +</button>}</div></div></section>
}
export default function LBRLWebsite(){const [guide,setGuide]=useState(false);return <><SiteHeader/><main id="main-content"><StudioHero onGuide={()=>setGuide(true)}/><div className="metrics"><div className="shell metrics-grid">{[['2013','Tattooing since'],['2×','Award winner'],['100%','Custom design'],['1:1','Private sessions']].map(([n,l])=><div key={l}><strong>{n}</strong><span>{l}</span></div>)}</div></div><Portfolio/>
<section id="about" className="section surface"><div className="shell"><div className="about-grid"><figure className="artist-photo"><Image sizes="(max-width: 850px) 90vw, 480px" src="/Dany 3.PNG" alt="Daniel Liberal tattooing in his studio" width="640" height="800" loading="lazy" decoding="async"/><figcaption>DANIEL LIBERAL / AT WORK</figcaption></figure><div><SectionTitle number="02" label="Body Harmony" title="A different way to see the body.">Tattooing starts with understanding how the body carries a design. Flow, movement and the way a piece lives on the skin over time.</SectionTitle><p className="body-copy">Tattooing since 2013, with recognition from conventions in New York and Portland. My approach stays the same: one-on-one collaboration and fully custom work.</p><div className="artist-card"><Image src="/Dani1.png" alt="Daniel Liberal, artist and owner" width="76" height="76" loading="lazy"/><div><strong>Daniel Liberal</strong><p className="micro">Artist & owner</p><p className="eyebrow">NYC 2016 / PORTLAND 2024</p></div></div><div className="actions"><a className="text-link" href="/artist/daniel-liberal">Meet Daniel Liberal ↗</a><button className="text-link" onClick={()=>setGuide(true)}>Read my studio philosophy ↗</button></div></div></div><div className="specialty-heading"><p className="eyebrow">Explore by specialty</p><h3>Different forms. One philosophy.</h3></div><div className="specialties">{tattooServices.map((s,i)=><a className="specialty" href={'/tattoos/'+s.slug} key={s.slug}><Image sizes="(max-width: 650px) 88vw, (max-width: 1000px) 30vw, 215px" src={'/portfolio/'+s.images[0][0]} alt="" width="300" height="240" loading="lazy"/><div><p className="eyebrow">0{i+1}</p><h3>{s.short}</h3><span aria-hidden="true">↗</span></div></a>)}</div></div></section>
<section id="process" className="section"><div className="shell"><SectionTitle number="03" label="The process" title="Considered from the first line.">Every project starts with an idea and develops into something uniquely yours.</SectionTitle><div className="process-grid process-editorial">{processSteps.map(s=><article className="panel" key={s.number}><p className="large-index">{s.number}</p><h3>{s.title}</h3><p className="body-copy">{s.desc}</p></article>)}</div><div className="between after-grid"><button className="button outline" onClick={()=>setGuide(true)}>How I organize my studio ↗</button><a className="text-link" href={studio.booking}>Request a free consultation ↗</a></div></div></section>
<section id="pricing" className="section surface"><div className="shell"><SectionTitle number="04" label="Investment" title="Time. Intention. Craft.">We establish your project's scope before you book a tattoo.</SectionTitle><PriceGrid/><div className="policy-panel"><div><h3>Deposits & cancellations</h3><p className="body-copy">{depositPolicy} {cancellationPolicy}</p></div><a className="button primary" href={studio.booking}>Start a project ↗</a></div></div></section>
<section id="reviews" className="section review-section"><div className="shell review-panel"><div><p className="eyebrow marker"><span>05</span>Client experience</p><h2><HeadingWords title="More than the tattoo."/></h2><p className="body-copy">Read about other clients’ experiences or share your own after a visit to the studio.</p></div><div className="actions"><a className="button outline" href={studio.google} target="_blank" rel="noopener noreferrer">Read Google reviews ↗</a><a className="text-link" href="/review" target="_blank" rel="noopener noreferrer">Write a Google review ↗</a></div></div></section>
<section id="faqs" className="section surface"><div className="shell faq-grid"><div><SectionTitle number="06" label="Before your session" title="Good to know."/><Image sizes="(max-width: 850px) 90vw, 490px" className="faq-image" src="/Dani2.png" alt="Daniel Liberal working in his tattoo studio" loading="lazy" width="500" height="400"/><StudioFilm/></div><FAQList/></div></section>
<section id="contact" className="section contact"><div className="contact-ornament" aria-hidden="true"/><div className="shell contact-content"><p className="eyebrow">07 / START SOMETHING</p><h2>Let's make<br/>something <em>yours.</em></h2><p className="body-copy">Tell me what you have in mind. Your first consultation is free.</p><div className="actions"><a className="button primary" href={studio.booking}>Request a consultation ↗</a><a className="button outline" href={'mailto:'+studio.email}>Email the studio</a></div><p className="micro">Private studio in Hazel Dell · By appointment only<br/><a className="text-link" href={studio.directions}>{studio.address} ↗</a></p></div></section></main><SiteFooter/><WelcomeIntro open={guide} onClose={()=>setGuide(false)}/></>}
