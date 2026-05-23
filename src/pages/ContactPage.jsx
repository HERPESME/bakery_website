import PageHeader from '../components/PageHeader.jsx'
import AboutUs from '../components/AboutUs.jsx'
import InstagramStrip from '../components/InstagramStrip.jsx'
import ContactForm from '../components/ContactForm.jsx'
import Reveal from '../components/Reveal.jsx'

export default function ContactPage() {
  return (
    <>
      <PageHeader
        kicker="Say hello"
        title="Contact"
        subtitle="Find us, follow us, or write to us. We read every message — even the complaints. Especially the complaints."
        bgImage="hero-bg.jpg"
      />
      <Reveal>
        <AboutUs />
      </Reveal>
      <InstagramStrip />
      <ContactForm />
    </>
  )
}
