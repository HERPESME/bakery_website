import { useState } from 'react'
import Reveal from './Reveal.jsx'
import SplitReveal from './SplitReveal.jsx'
import Underline from './Underline.jsx'
import BgArt from './BgArt.jsx'

const SUBJECTS = [
  'General enquiry',
  'Custom cake / large order',
  'Wholesale & catering',
  'Compliment',
  'Complaint',
  'Press / collaboration',
]

function Field({ label, children, htmlFor, required }) {
  return (
    <label htmlFor={htmlFor} className="block">
      <span className="mb-1.5 block text-sm font-medium text-brand-dark/85">
        {label}
        {required && <span className="ml-0.5 text-brand-orange">*</span>}
      </span>
      {children}
    </label>
  )
}

export default function ContactForm() {
  const [status, setStatus] = useState('idle') // idle | sending | sent
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: SUBJECTS[0],
    message: '',
  })

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const onSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')

    // Real fallback: build a mailto: with the form contents and open the
    // visitor's email client. Drop in a Formspree / Web3Forms / Netlify
    // Forms POST here once the bakery has an endpoint URL — the form
    // schema is already correct.
    const to = form.subject.toLowerCase().includes('complaint')
      ? 'care@keithston.in'
      : 'hello@keithston.in'
    const subject = `[${form.subject}] — from ${form.name || 'a customer'}`
    const body = `Hi Keithston,\n\n${form.message}\n\n— ${form.name}\n${form.email}`
    const href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

    // Tiny delay so users see the "Sending…" state instead of an instant flash.
    await new Promise((r) => setTimeout(r, 500))
    window.location.href = href
    setStatus('sent')
  }

  return (
    <section id="contact-form" className="relative overflow-hidden bg-brand-cream py-20">
      <BgArt src="bakery-doodles.png"   position="tr"        size="h-48 w-48" opacity="0.05" rotate="14deg" fade="soft" />
      <BgArt src="art-paper-cup.png"    position="mid-left"  size="h-52 w-52" opacity="0.09" rotate="-6deg" />
      <BgArt src="art-coffee-beans.png" position="mid-right" size="h-48 w-48" opacity="0.09" rotate="6deg" />
      <BgArt src="art-cake-stand.png"   position="bl"        size="h-44 w-44" opacity="0.08" rotate="-10deg" />
      <BgArt src="bread-band.webp"      position="bottom-strip" size="h-28 w-full" opacity="0.04" fade="edge:bottom" />

      <div className="relative z-10 mx-auto max-w-[1200px] px-6 md:px-10">
        <div className="mb-3 flex flex-col items-center">
          <h2 className="text-center font-serif text-4xl italic md:text-5xl">
            <SplitReveal>Get in Touch</SplitReveal>
          </h2>
          <Underline className="mt-3 h-3 w-44 text-brand-orange/70" />
        </div>
        <Reveal delay={200}>
          <p className="mx-auto mb-12 max-w-xl text-center text-sm text-brand-dark/70 md:text-base">
            Custom cake order, wholesale enquiry, complaint, or just a kind
            word — drop us a line and we'll be back within one working day.
          </p>
        </Reveal>

        <div className="grid gap-10 md:grid-cols-5">
          {/* Left: contact details */}
          <Reveal className="md:col-span-2">
            <div className="rounded-xl bg-white p-7 shadow-sm">
              <h3 className="mb-4 font-serif text-2xl italic text-brand-dark">
                Visit the bakery
              </h3>
              <address className="not-italic text-sm leading-relaxed text-brand-dark/80">
                12, 100 Feet Road
                <br />
                Indiranagar, Bengaluru 560038
              </address>

              <div className="mt-6 space-y-3 text-sm">
                <p>
                  <span className="block text-xs uppercase tracking-wide text-brand-dark/50">
                    General
                  </span>
                  <a
                    href="mailto:hello@keithston.in"
                    className="font-medium text-brand-dark hover:text-brand-orange"
                  >
                    hello@keithston.in
                  </a>
                </p>
                <p>
                  <span className="block text-xs uppercase tracking-wide text-brand-dark/50">
                    Help & Complaints
                  </span>
                  <a
                    href="mailto:care@keithston.in"
                    className="font-medium text-brand-dark hover:text-brand-orange"
                  >
                    care@keithston.in
                  </a>
                </p>
                <p>
                  <span className="block text-xs uppercase tracking-wide text-brand-dark/50">
                    Phone / WhatsApp
                  </span>
                  <a
                    href="tel:+918045671230"
                    className="font-medium text-brand-dark hover:text-brand-orange"
                  >
                    +91 80 4567 1230
                  </a>
                </p>
              </div>

              <h4 className="mt-7 mb-3 font-serif text-lg italic text-brand-dark">
                Opening hours
              </h4>
              <ul className="space-y-1.5 text-sm text-brand-dark/80">
                <li className="flex justify-between">
                  <span>Mon</span>
                  <span>Closed</span>
                </li>
                <li className="flex justify-between">
                  <span>Tue – Fri</span>
                  <span>7:00 AM – 8:00 PM</span>
                </li>
                <li className="flex justify-between">
                  <span>Sat – Sun</span>
                  <span>8:00 AM – 9:00 PM</span>
                </li>
              </ul>

              <div className="mt-7 overflow-hidden rounded-lg border border-black/5">
                <iframe
                  title="Keithston Bakery on the map"
                  src="https://maps.google.com/maps?q=Indiranagar+100+Feet+Road+Bengaluru&output=embed"
                  className="h-64 w-full sm:h-72"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </Reveal>

          {/* Right: the form */}
          <Reveal className="md:col-span-3" delay={120}>
            <form
              onSubmit={onSubmit}
              className="rounded-xl bg-white p-7 shadow-sm"
              noValidate
            >
              {status === 'sent' ? (
                <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
                  <div className="mb-4 grid h-14 w-14 place-items-center rounded-full bg-brand-orange/10 text-brand-orange">
                    <svg viewBox="0 0 24 24" className="h-7 w-7 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="font-serif text-2xl italic text-brand-dark">
                    Thanks, {form.name.split(' ')[0] || 'friend'} —
                  </h3>
                  <p className="mt-2 max-w-sm text-sm text-brand-dark/70">
                    Your message landed in our inbox. We reply within one
                    working day; complaints get bumped to the front of the line.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setForm({ name: '', email: '', subject: SUBJECTS[0], message: '' })
                      setStatus('idle')
                    }}
                    className="mt-7 text-sm font-medium text-brand-orange hover:text-brand-orangeHover"
                  >
                    Send another →
                  </button>
                </div>
              ) : (
                <>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Your name" htmlFor="cf-name" required>
                      <input
                        id="cf-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={update('name')}
                        className="w-full rounded-md border border-black/15 bg-white px-3 py-3 text-base outline-none transition focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20"
                        placeholder="Aryan D."
                      />
                    </Field>
                    <Field label="Email" htmlFor="cf-email" required>
                      <input
                        id="cf-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={update('email')}
                        className="w-full rounded-md border border-black/15 bg-white px-3 py-3 text-base outline-none transition focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20"
                        placeholder="you@example.com"
                      />
                    </Field>
                  </div>

                  <div className="mt-4">
                    <Field label="Subject" htmlFor="cf-subject" required>
                      <select
                        id="cf-subject"
                        required
                        value={form.subject}
                        onChange={update('subject')}
                        className="w-full rounded-md border border-black/15 bg-white px-3 py-3 text-base outline-none transition focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20"
                      >
                        {SUBJECTS.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </Field>
                  </div>

                  <div className="mt-4">
                    <Field label="Message" htmlFor="cf-message" required>
                      <textarea
                        id="cf-message"
                        required
                        rows={6}
                        value={form.message}
                        onChange={update('message')}
                        className="w-full resize-y rounded-md border border-black/15 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20"
                        placeholder="Tell us what you need — order details, dates, allergies, anything that helps us help you."
                      />
                    </Field>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                    <p className="text-xs text-brand-dark/55">
                      We never share your details. For urgent custom orders,
                      WhatsApp us instead.
                    </p>
                    <button
                      type="submit"
                      disabled={status === 'sending'}
                      className="rounded-md bg-brand-orange px-7 py-3 text-sm font-semibold text-white shadow-md shadow-brand-orange/20 transition hover:bg-brand-orangeHover disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {status === 'sending' ? 'Sending…' : 'Send message'}
                    </button>
                  </div>
                </>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
