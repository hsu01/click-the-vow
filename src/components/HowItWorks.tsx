import { MousePointerClick, Send, Link2 } from 'lucide-react'
import { siteContent } from '../content'

const stepIcons = [MousePointerClick, Send, Link2]

export default function HowItWorks() {
  const { howItWorks } = siteContent

  return (
    <section id="how-it-works" className="bg-cream py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <p className="eyebrow section-eyebrow">{howItWorks.eyebrow}</p>
        <h2 className="text-center font-display text-3xl font-bold text-ink md:text-4xl">
          {howItWorks.heading}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-ink-soft">
          {howItWorks.subheading}
        </p>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {howItWorks.steps.map((step, i) => {
            const Icon = stepIcons[i % stepIcons.length]
            return (
              <div
                key={step.title}
                className="process-card rounded-2xl bg-ivory p-7 shadow-sm ring-1 ring-sand"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-display text-lg font-bold text-gold-deep">
                    {howItWorks.stepLabel} {i + 1}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-ink-soft">{step.text}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
