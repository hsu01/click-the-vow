import { Check, Clock, RefreshCw, CalendarDays, Star } from 'lucide-react'
import { siteContent } from '../content'

export default function Tiers() {
  const { tiers } = siteContent

  return (
    <section id="pricing" className="bg-ivory py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-center font-display text-3xl font-bold text-ink md:text-4xl">
          {tiers.heading}
        </h2>
        <p className="mx-auto mt-2 text-center font-display text-xl italic text-gold-deep">
          {tiers.headingMyanmar}
        </p>
        <p className="mx-auto mt-3 max-w-xl text-center text-ink-soft">
          {tiers.subheading}
        </p>
        <p className="mt-4 text-center text-sm font-semibold text-gold-deep">
          {tiers.foundingNote}
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {tiers.tiers.map((tier) => {
            const popular = tier.id === 'signature'
            return (
              <div
                key={tier.id}
                className={`relative flex flex-col rounded-2xl p-7 shadow-sm ${
                  popular
                    ? 'bg-ink text-ivory ring-2 ring-gold md:-translate-y-2'
                    : 'bg-cream text-ink ring-1 ring-sand'
                }`}
              >
                {popular && (
                  <span className="absolute -top-3 left-1/2 flex -translate-x-1/2 items-center gap-1 whitespace-nowrap rounded-full bg-gold px-4 py-1 text-xs font-bold uppercase tracking-wide text-white">
                    <Star className="h-3 w-3" fill="currentColor" />
                    {tiers.mostPopular}
                  </span>
                )}
                <h3 className="font-display text-2xl font-bold">{tier.name}</h3>
                <p className={`mt-1 text-sm ${popular ? 'text-gold-soft' : 'text-ink-soft'}`}>
                  {tier.tagline}
                </p>
                <div className="mt-5 flex items-baseline gap-2">
                  <span className="font-display text-4xl font-bold">${tier.foundingPrice}</span>
                  <span
                    className={`text-lg line-through ${popular ? 'text-gold-soft' : 'text-ink-soft'}`}
                  >
                    ${tier.price}
                  </span>
                  <span className={`text-sm ${popular ? 'text-gold-soft' : 'text-ink-soft'}`}>
                    {tiers.currency}
                  </span>
                </div>
                <ul className="mt-6 flex-1 space-y-2.5">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm">
                      <Check
                        className={`mt-0.5 h-4 w-4 shrink-0 ${popular ? 'text-gold-soft' : 'text-gold-deep'}`}
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <div
                  className={`mt-6 space-y-1.5 border-t pt-4 text-sm ${
                    popular ? 'border-gold-deep/40 text-gold-soft' : 'border-sand text-ink-soft'
                  }`}
                >
                  <p className="flex items-center gap-2">
                    <Clock className="h-4 w-4" /> {tier.delivery}
                  </p>
                  <p className="flex items-center gap-2">
                    <RefreshCw className="h-4 w-4" /> {tier.revisions}
                  </p>
                  <p className="flex items-center gap-2">
                    <CalendarDays className="h-4 w-4" /> {tier.liveFor}
                  </p>
                </div>
                <p
                  className={`mt-4 text-sm font-medium ${popular ? 'text-ivory' : 'text-ink'}`}
                >
                  {tier.bestFor}
                </p>
                <a
                  href="#contact"
                  className={`mt-6 rounded-full py-3 text-center font-medium transition-colors ${
                    popular
                      ? 'bg-gold text-white hover:bg-gold-deep'
                      : 'bg-ink text-ivory hover:bg-gold-deep'
                  }`}
                >
                  {tiers.choosePrefix} {tier.name}
                </a>
              </div>
            )
          })}
        </div>
        <div className="mx-auto mt-9 max-w-3xl text-center text-xs text-ink-soft"><p>{tiers.paymentNote}</p><p className="mt-2">{tiers.wordingNote}</p></div>
      </div>
    </section>
  )
}
