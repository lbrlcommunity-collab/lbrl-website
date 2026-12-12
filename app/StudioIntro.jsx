import Image from 'next/image'

// The original intro draws in the page margin, outside the interaction path.
export default function StudioIntro() {
  return (
    <span className="studio-imprint" aria-hidden="true">
      <span>LBRL / VANCOUVER, WA<br />BODY / FORM / FLOW</span>
      <span className="plate-seal">
        <svg viewBox="0 0 240 240" focusable="false" fill="none">
          <circle pathLength="100" className="intro-orbit" cx="120" cy="120" r="109" />
          <circle pathLength="100" className="intro-orbit intro-orbit-inner" cx="120" cy="120" r="86" />
          <path pathLength="100" className="intro-shape" d="M120 18 208 69 208 171 120 222 32 171 32 69Z M120 18 208 171 32 171Z M32 69 208 69 120 222Z" />
          <path pathLength="100" className="intro-cross" d="M120 0V22M120 218V240M0 120H22M218 120H240" />
        </svg>
        <Image src="/Tribal Logo.jpg" alt="" width={32} height={32} />
      </span>
      <span>LBRL<br />TATTOO STUDIO</span>
    </span>
  )
}
