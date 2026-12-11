// Public studio settings. Confirm the deposit amounts before deploying.
const googlePlaceId = 'ChIJ5eJOHzqUfwUR2JNYzeR-SFs'
const address = '9013 NE Hwy 99, Vancouver, WA 98665'
const destination = encodeURIComponent('LBRL Tattoo Studio, '+address)

export const studio = {
  name: 'LBRL Tattoo Studio', artist: 'Daniel Liberal',
  email: 'Liberaltattoos@gmail.com', phone: '+1-360-901-0636',
  address,
  url: 'https://www.lbrltattoos.com', shop: 'https://shop.lbrltattoos.com/',
  directions: 'https://www.google.com/maps/dir/?api=1&destination='+destination+'&destination_place_id='+googlePlaceId,
  map: 'https://www.google.com/maps/search/?api=1&query='+destination+'&query_place_id='+googlePlaceId,
  booking: '/booking', provider: 'https://ta2.do/Dani_lbrl',
  release: 'https://book.lbrltattoos.com/release-form',
  instagram: 'https://instagram.com/danilbrl_tattoo',
  facebook: 'https://facebook.com/lbrltattoos',
  google: 'https://search.google.com/local/reviews?placeid='+googlePlaceId,
  writeReview: 'https://search.google.com/local/writereview?placeid='+googlePlaceId,
  consultationFee: 0, hourlyRate: 260, largeDeposit: 300,
  mediumMin: 500, mediumMax: 750, mediumDeposit: 250,
  smallMin: 150, smallMax: 350, smallDepositMin: 50, smallDepositMax: 100,
  cancellationHours: 72, lateMinutes: 30, minimumAge: 18,
}
const p = studio
const money = n => '$' + n
const range = (a,b) => money(a) + '–' + money(b)
export const consultationPolicy = p.consultationFee === 0 ? 'Consultations are free. A deposit is required only when we agree to book your tattoo appointment.' : 'Consultations cost ' + money(p.consultationFee) + '. A separate deposit is required to book the tattoo appointment.'
export const designPolicy = 'I prepare your custom artwork after we agree on the concept. We review the design and placement in person on the day of your tattoo session, unless we arrange a separate review in advance.'
export const depositPolicy = 'Tattoo deposits secure your appointment, cover design time, are non-refundable and are applied toward your final session.'
export const cancellationPolicy = 'Cancellations or reschedules with less than ' + p.cancellationHours + ' hours’ notice forfeit the deposit. A new deposit is required to book again. Arrivals more than ' + p.lateMinutes + ' minutes late without notice count as a no-show.'
export const eligibilityPolicy = 'You must be at least ' + p.minimumAge + ' years old and present a valid ID. No exceptions.'
export const priceCards = [
  {key:'large',title:'Large-scale work',price:money(p.hourlyRate),unit:'/hour',deposit:money(p.largeDeposit)+' deposit',description:'Half sleeves, full sleeves, back pieces and leg sleeves. Custom composition designed around your anatomy.'},
  {key:'medium',title:'Medium work',price:range(p.mediumMin,p.mediumMax),deposit:money(p.mediumDeposit)+' deposit',description:'Flat-rate custom projects, depending on the size, placement and detail.'},
  {key:'small',title:'Small work',price:range(p.smallMin,p.smallMax),deposit:range(p.smallDepositMin,p.smallDepositMax)+' deposit',description:'Names, symbols and simple designs. '+money(p.smallMin)+' studio minimum.'},
]
export const processSteps = [
  {number:'01',title:'Consultation',desc:consultationPolicy+' We discuss your idea, references, placement and budget.'},
  {number:'02',title:'Booking & design',desc:'Once we agree on the project, your deposit secures the tattoo appointment. I prepare the original artwork.'},
  {number:'03',title:'Tattoo session',desc:'We review the design and placement in person before tattooing in my private studio.'},
  {number:'04',title:'Aftercare',desc:'You leave with clear aftercare instructions and guidance on what to expect while your tattoo heals.'},
]
export const faqs = [
  {q:'Am I eligible for a tattoo?',a:eligibilityPolicy},
  {q:'Are consultations free?',a:consultationPolicy},
  {q:'What should I expect from a large-scale tattoo?',a:'Sleeves, back pieces and full leg pieces are a commitment of time and budget. Projects are completed over multiple sessions, with timelines depending on the design, your body and how you sit. Quality comes first.'},
  {q:'How does pricing work?',a:priceCards.map(c=>c.title+': '+c.price+(c.unit||'')+', '+c.deposit+'.').join(' ')+' '+depositPolicy},
  {q:'What is required to secure an appointment?',a:depositPolicy+' '+consultationPolicy},
  {q:'What if I need to cancel or reschedule?',a:cancellationPolicy},
  {q:'Will I see the design before the tattoo?',a:designPolicy},
  {q:'How should I prepare for my session?',a:'Get a good night’s rest, eat beforehand and stay hydrated. Bring snacks or a blanket if that helps you stay comfortable.'},
  {q:'Does submitting an inquiry confirm an appointment?',a:'No. We first discuss your project. Your tattoo appointment is confirmed separately after we agree on the scope, date and deposit.'},
]
