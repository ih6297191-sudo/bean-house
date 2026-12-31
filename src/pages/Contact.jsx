import { useState } from 'react'
import { Mail, MessageCircle, MapPin, ChevronDown, Send } from 'lucide-react'

const contactEmail = 'thebeanhousestandard@gmail.com'
const whatsappUrl = 'https://wa.me/8801577709756'

export default function Contact() {
  const [openFaq, setOpenFaq] = useState(0)
  const [sent, setSent] = useState(false)
  const faqs = [
    ['Do you offer dairy alternatives?','Yes. Oat and almond milk are available as alternatives.'],
    ['Is this shop open every day?','All demo locations are open daily, with individual hours shown on the Locations page.'],
    ['Can I reserve a table?','At the moment, seating is available on a first-come basis.'],
  ]
  return (
    <main className="page-main">
      <section className="page-hero compact contact-hero"><h1>Contact</h1><p className="eyebrow">Say hello</p></section>
      <section className="contact-section">
        <div className="contact-info"><p>Questions, thoughtful feedback or a simple coffee conversation—we’d love to hear from you.</p><div><Mail /><span><strong>Email</strong><a href={`mailto:${contactEmail}`}>{contactEmail}</a></span></div><div><MessageCircle /><span><strong>WhatsApp</strong><a className="whatsapp-link" href={whatsappUrl} target="_blank" rel="noreferrer">Message us on WhatsApp</a></span></div><div><MapPin /><span><strong>Flagship</strong>24 Gulshan Avenue, Dhaka</span></div></div>
        <form className="contact-form" onSubmit={(event) => { event.preventDefault(); if (!event.currentTarget.reportValidity()) return; setSent(true); event.currentTarget.reset() }}>
          <p className="eyebrow">Write to the House</p><h2>Let’s talk coffee.</h2>
          <label htmlFor="contact-name">Full name<input id="contact-name" name="name" autoComplete="name" required minLength="2" maxLength="100" /></label>
          <label htmlFor="contact-email">Email<input id="contact-email" name="email" type="email" autoComplete="email" required /></label>
          <label htmlFor="contact-subject">Subject<input id="contact-subject" name="subject" required minLength="3" maxLength="120" /></label>
          <label htmlFor="contact-message">Message<textarea id="contact-message" name="message" rows="5" required minLength="10" maxLength="2000" /></label>
          <button className="button primary" type="submit"><Send size={16} /> Send message</button>
          {sent && <p className="form-success" role="status">Thanks for reaching out. This demo form has recorded your message locally; no email was sent.</p>}
        </form>
      </section>
      <section className="section faq-section"><p className="eyebrow">Good to know</p><h2 className="section-title">Frequently asked</h2>{faqs.map(([question, answer], i) => <div className="faq" key={question}><button onClick={() => setOpenFaq(openFaq === i ? -1 : i)} aria-expanded={openFaq === i}><span>{question}</span><ChevronDown className={openFaq === i ? 'open' : ''} /></button>{openFaq === i && <p>{answer}</p>}</div>)}</section>
    </main>
  )
}
