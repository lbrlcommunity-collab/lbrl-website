// Public studio information. Do not put client records or secrets here.
// Preserve the currently published rates until the studio owner approves any changes.
export const BOOKING_PATH = '/booking'
export const BOOKING_URL = 'https://ta2.do/Dani_lbrl'
export const RELEASE_URL = 'https://book.lbrltattoos.com/release-form'
export const STUDIO_EMAIL = 'Liberaltattoos@gmail.com'
export const studioPolicy = {
  consultationFee: 0,
  hourlyRate: 260,
  largeDeposit: 300,
  mediumMin: 500,
  mediumMax: 750,
  mediumDeposit: 250,
  smallMin: 150,
  smallMax: 350,
  smallDepositMin: 50,
  smallDepositMax: 100,
  cancellationHours: 72,
  lateMinutes: 30,
  minimumAge: 18,
}
const p = studioPolicy
const dollars = n => '$' + n
const priceRange = (min, max) => dollars(min) + ' to ' + dollars(max)
const depositText = n => dollars(n) + ' deposit to book'
export const depositPolicy = 'Tattoo deposits secure your booking, cover design time, are non-refundable, and are applied toward the final session.'
export const designPolicy = 'I prepare your custom artwork after we agree on the concept. We review the design in person on the day of your tattoo appointment, unless we arrange a separate review in advance. I do not normally send work-in-progress artwork.'
export const cancellationPolicy = 'Cancellations or reschedules with less than ' + p.cancellationHours + ' hours notice forfeit the deposit. A new deposit is required to book again.'
export const latePolicy = 'Arrivals more than ' + p.lateMinutes + ' minutes late without notice count as a no-show.'
export const eligibilityPolicy = 'You must be ' + p.minimumAge + ' years or older and present a valid ID. No exceptions.'
export const consultationPolicy = 'Consultations are free. A deposit is required only when we agree to book the actual tattoo appointment.'
export const priceCards = [
  { key: 'large', title: 'Large-Scale Work', price: dollars(p.hourlyRate), unit: '/hour', deposit: depositText(p.largeDeposit), description: 'Half sleeves, full sleeves, back pieces and leg pieces. Custom composition, planned around your anatomy. Your deposit goes toward the final session.' },
  { key: 'medium', title: 'Medium Work', price: priceRange(p.mediumMin, p.mediumMax), deposit: depositText(p.mediumDeposit), description: 'Flat rate depending on detail. Design is prepared and reviewed on the day of your session unless arranged otherwise.' },
  { key: 'small', title: 'Small Work', price: priceRange(p.smallMin, p.smallMax), deposit: priceRange(p.smallDepositMin, p.smallDepositMax) + ' deposit', description: 'Names, symbols and simple designs. ' + dollars(p.smallMin) + ' minimum. Design reviewed on the day of your session unless arranged otherwise.' },
]
export const processSteps = [
  { number: '01', title: 'Consultation', desc: 'We discuss your idea, placement, references and budget in a free consultation.' },
  { number: '02', title: 'Booking & Design', desc: 'Once we agree on the project, your deposit secures your tattoo appointment. I prepare custom artwork for your session.' },
  { number: '03', title: 'Session', desc: 'We review the design and placement in person before tattooing at my private studio. Bring snacks or a blanket if you like.' },
  { number: '04', title: 'Aftercare', desc: 'You leave with clear aftercare instructions and I walk you through what to expect as your piece heals.' },
]
export const faqs = [
  { q: 'Am I eligible for a tattoo?', a: eligibilityPolicy },
  { q: 'Are consultations free?', a: consultationPolicy },
  { q: 'What should I expect from a large-scale tattoo?', a: 'Large-scale projects like sleeves, back pieces, or full leg pieces require a real commitment of time and budget. These projects are completed over multiple sessions, and timelines vary depending on the design, your body, and how you sit. Rushing a tattoo usually affects the quality, so the focus is always on doing it right rather than doing it fast.' },
  { q: 'How does pricing work?', a: 'Large-scale projects are priced at ' + dollars(p.hourlyRate) + ' per hour with a ' + dollars(p.largeDeposit) + ' deposit. Medium projects are a flat rate from ' + priceRange(p.mediumMin, p.mediumMax) + ' with a ' + dollars(p.mediumDeposit) + ' deposit. Small tattoos range from ' + priceRange(p.smallMin, p.smallMax) + ' with deposits from ' + priceRange(p.smallDepositMin, p.smallDepositMax) + '. Deposits go toward the final session.' },
  { q: "What's required to secure an appointment?", a: depositPolicy },
  { q: 'What if I need to cancel or reschedule?', a: cancellationPolicy + ' ' + latePolicy },
  { q: 'Will I see the design before the tattoo?', a: designPolicy },
  { q: 'How should I prepare for my session?', a: "Get a good night's rest, eat beforehand, stay hydrated, and bring snacks if you'd like. You're welcome to bring a blanket or anything that helps you stay comfortable during the session." },
  { q: 'What am I agreeing to when I book?', a: 'Before booking a tattoo, review the pricing and deposit terms agreed for your project. Submitting an inquiry or scheduling a free consultation does not confirm a tattoo appointment.' },
]
