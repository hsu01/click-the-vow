import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { siteContent } from '../content'

export default function Faq() {
  const { faq } = siteContent
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="bg-ivory py-16 md:py-20">
      <div className="mx-auto max-w-3xl px-6">
        <p className="eyebrow section-eyebrow">{faq.eyebrow}</p>
        <h2 className="text-center font-display text-3xl font-bold text-ink md:text-4xl">
          {faq.heading}
        </h2>
        <p className="mt-3 text-center text-ink-soft">{faq.subheading}</p>
        <div className="mt-10 space-y-3">
          {faq.items.map((item, i) => {
            const isOpen = open === i
            return (
              <div key={item.question} data-open={isOpen} className="faq-item overflow-hidden rounded-2xl bg-cream ring-1 ring-sand">
                <button
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between px-6 py-4 text-left"
                >
                  <span className="font-display text-lg font-bold text-ink">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-gold-deep transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p id={`faq-answer-${i}`} className="px-6 pb-5 text-ink-soft">{item.answer}</p>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
