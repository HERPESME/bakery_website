import { Link } from 'react-router-dom'
import Image from './Image.jsx'

function SocialIcon({ children, href = '#', label }) {
  return (
    <a
      href={href}
      aria-label={label}
      target="_blank"
      rel="noopener noreferrer"
      className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white transition hover:bg-brand-gold/30 hover:text-brand-gold"
    >
      {children}
    </a>
  )
}

const hours = [
  { day: 'Mon',       time: 'Closed' },
  { day: 'Tue – Fri', time: '7:00 AM – 8:00 PM' },
  { day: 'Sat – Sun', time: '8:00 AM – 9:00 PM' },
]

// "From the oven this week" — short mini-feed so visitors get a reason to
// come back next Monday. Bake-of-the-day data lives in a JSON file so the
// bakery can update it without touching code (see public/data/oven.json).
const ovenFeed = [
  { day: 'This Saturday', name: 'Walnut Sourdough',     img: 'bread-3.jpg' },
  { day: 'Friday',        name: 'Chocolate Babka',      img: 'fav-2.jpg' },
  { day: 'All week',      name: 'Cinnamon Rolls',       img: 'fav-4.jpg' },
]

export default function Footer() {
  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-brand-darker text-white"
    >
      <Image
        src="footer-bg.jpg"
        alt=""
        placeholderLabel="Footer texture"
        wrapperClassName="absolute inset-0"
        className="h-full w-full object-cover opacity-30"
      />
      <div className="absolute inset-0 bg-brand-darker/80" />

      <div className="relative mx-auto max-w-[1200px] px-6 py-14 md:px-10">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-center">
          <Image
            src="logo.png"
            alt="Keithston"
            placeholderLabel="Logo"
            className="h-12 w-auto"
            wrapperClassName="h-12 w-32"
          />
          <div className="flex items-center gap-4">
            <span className="font-serif text-lg italic text-brand-gold">
              Follow us
            </span>
            <SocialIcon href="https://facebook.com/keithston" label="Keithston on Facebook">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                <path d="M22 12a10 10 0 10-11.6 9.9V14.9H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.7l-.4 2.9h-2.3V22A10 10 0 0022 12z" />
              </svg>
            </SocialIcon>
            <SocialIcon href="https://pinterest.com/keithston" label="Keithston on Pinterest">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                <path d="M12.04 2C6.55 2 2.5 6.04 2.5 11.46c0 4.16 2.55 7.71 6.16 9.13-.08-.78-.16-1.96.03-2.81.18-.76 1.16-4.85 1.16-4.85s-.3-.6-.3-1.48c0-1.39.81-2.43 1.81-2.43.85 0 1.27.64 1.27 1.41 0 .86-.55 2.14-.83 3.33-.24 1 .5 1.81 1.49 1.81 1.79 0 3.16-1.89 3.16-4.61 0-2.41-1.74-4.1-4.21-4.1-2.87 0-4.55 2.15-4.55 4.37 0 .87.33 1.8.75 2.3.08.1.09.19.07.29-.07.31-.24 1-.27 1.13-.04.18-.14.22-.32.13-1.2-.56-1.95-2.31-1.95-3.72 0-3.03 2.2-5.81 6.34-5.81 3.33 0 5.92 2.37 5.92 5.55 0 3.31-2.09 5.97-4.99 5.97-.97 0-1.89-.51-2.2-1.1l-.6 2.28c-.22.84-.81 1.89-1.21 2.53.91.28 1.88.43 2.88.43 5.49 0 9.96-4.04 9.96-9.46S17.53 2 12.04 2z" />
              </svg>
            </SocialIcon>
            <SocialIcon href="https://wa.me/918045671230" label="Order from Keithston on WhatsApp">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                <path d="M20.52 3.48A11.93 11.93 0 0012.06 0C5.5 0 .14 5.36.14 11.92a11.86 11.86 0 001.61 6L0 24l6.27-1.65a11.93 11.93 0 005.78 1.47h.01c6.56 0 11.92-5.36 11.92-11.92a11.85 11.85 0 00-3.46-8.42zM12.06 21.8h-.01a9.86 9.86 0 01-5.03-1.38l-.36-.21-3.72.98 1-3.62-.24-.37A9.84 9.84 0 012.2 11.92c0-5.45 4.43-9.88 9.88-9.88a9.81 9.81 0 016.99 2.9 9.79 9.79 0 012.89 6.99c0 5.45-4.43 9.87-9.9 9.87zm5.42-7.4c-.3-.15-1.76-.87-2.04-.97s-.47-.15-.67.15-.77.97-.94 1.16c-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.21-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.21 5.08 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2-1.41.25-.69.25-1.28.18-1.41-.07-.13-.27-.2-.57-.35z" />
              </svg>
            </SocialIcon>
            <SocialIcon href="https://instagram.com/keithston" label="Keithston on Instagram">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.22.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.05.41 2.22.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.22a3.7 3.7 0 01-.9 1.38 3.7 3.7 0 01-1.38.9c-.42.16-1.05.36-2.22.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.22-.41a3.7 3.7 0 01-1.38-.9 3.7 3.7 0 01-.9-1.38c-.16-.42-.36-1.05-.41-2.22C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.22.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.05-.36 2.22-.41C8.42 2.17 8.8 2.16 12 2.16zm0-2.16C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.85 5.85 0 00-2.13 1.38A5.85 5.85 0 00.63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.32.78.74 1.44 1.38 2.13.69.64 1.35 1.06 2.13 1.38.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.85 5.85 0 002.13-1.38 5.85 5.85 0 001.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.85 5.85 0 00-1.38-2.13A5.85 5.85 0 0019.86.63c-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0zm0 5.84A6.16 6.16 0 1018.16 12 6.16 6.16 0 0012 5.84zm0 10.16A4 4 0 1116 12a4 4 0 01-4 4zm6.4-11.85a1.44 1.44 0 11-1.44-1.44 1.44 1.44 0 011.44 1.44z" />
              </svg>
            </SocialIcon>
          </div>
        </div>

        {/* From the oven this week */}
        <div className="border-b border-white/10 py-10">
          <div className="mb-5 flex items-baseline justify-between">
            <h4 className="font-serif text-2xl italic text-brand-gold">
              From the oven this week
            </h4>
            <span className="text-xs uppercase tracking-[0.2em] text-white/50">
              Updated weekly
            </span>
          </div>
          <ul className="grid gap-6 sm:grid-cols-3">
            {ovenFeed.map((item) => (
              <li key={item.name} className="flex items-center gap-3">
                <Image
                  src={item.img}
                  alt={item.name}
                  placeholderLabel={item.name}
                  wrapperClassName="h-16 w-16 flex-none overflow-hidden rounded-md ring-1 ring-white/10"
                  className="h-full w-full object-cover"
                />
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-brand-gold">
                    {item.day}
                  </p>
                  <p className="truncate font-serif text-base italic text-white/90">
                    {item.name}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-1 gap-10 py-12 md:grid-cols-3">
          <div>
            <h4 className="mb-5 font-serif text-2xl italic text-brand-gold">
              Visit Us
            </h4>
            <ul className="space-y-1 text-sm text-white/85">
              <li>
                <a href="tel:+918045671230" className="-mx-1 inline-block px-1 py-1.5 hover:text-brand-gold">
                  +91 80 4567 1230
                </a>
              </li>
              <li>
                <a href="mailto:hello@keithston.in" className="-mx-1 inline-block px-1 py-1.5 hover:text-brand-gold">
                  hello@keithston.in
                </a>
              </li>
              <li className="py-1.5">12, 100 Feet Road</li>
              <li className="py-1.5">Indiranagar, Bengaluru 560038</li>
            </ul>
          </div>

          <div>
            <h4 className="mb-5 font-serif text-2xl italic text-brand-gold">
              Explore
            </h4>
            <ul className="space-y-3 text-sm text-white/85">
              <li><Link to="/" className="hover:text-brand-gold">Home</Link></li>
              <li><Link to="/menu" className="hover:text-brand-gold">Menu</Link></li>
              <li><Link to="/craft" className="hover:text-brand-gold">Our Craft</Link></li>
              <li><Link to="/contact" className="hover:text-brand-gold">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-5 font-serif text-2xl italic text-brand-gold">
              Opening Hours
            </h4>
            <ul className="space-y-3 text-sm">
              {hours.map((h) => (
                <li key={h.day} className="flex justify-between gap-4">
                  <span className="text-brand-gold">{h.day}</span>
                  <span className="text-white/90">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 text-center text-xs text-white/60">
          © {new Date().getFullYear()} Keithston Bakery. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
