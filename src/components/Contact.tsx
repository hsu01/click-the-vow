import { MessageCircle } from 'lucide-react'
import { Bow, Flower } from './StudioDoodles'
import { siteContent } from '../content'

export default function Contact() {
  const { contact } = siteContent

  return (
    <section id="contact" className="bg-ink py-16 text-center text-ivory md:py-20">
      <Bow className="contact-bow"/><Flower className="contact-flower"/>
      <div className="contact-copy mx-auto max-w-2xl px-6">
        <p className="eyebrow section-eyebrow">{contact.eyebrow}</p>
        <h2 className="font-display text-3xl font-bold md:text-4xl">{contact.heading}</h2>
        <p className="mt-2 font-display text-xl italic text-gold-soft">
          {contact.headingMyanmar}
        </p>
        <p className="mx-auto mt-4 max-w-xl text-ivory/80">{contact.text}</p>
        <a
          href={contact.messengerUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-gold px-8 py-3.5 font-medium text-white transition-colors hover:bg-gold-deep"
        >
          <MessageCircle className="h-5 w-5" />
          {contact.buttonLabel}
        </a>
        <p className="mt-5 text-sm text-ivory/60">{contact.note}</p>
      </div>
    </section>
  )
}
