import { Heart, ArrowRight } from 'lucide-react'
import { siteContent } from '../content'

export default function Hero() {
  const { brand, nav, hero } = siteContent

  return (
    <header className="relative overflow-hidden bg-ivory">
      {/* soft gold wash decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full opacity-40"
        style={{ background: 'radial-gradient(circle, #d9c08a 0%, transparent 70%)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 h-72 w-72 rounded-full opacity-30"
        style={{ background: 'radial-gradient(circle, #e8d5d0 0%, transparent 70%)' }}
      />

      <nav className="relative mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <a href="#top" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold text-ivory">
            <Heart className="h-4 w-4" fill="currentColor" />
          </span>
          <span className="font-display text-xl font-bold tracking-wide text-ink">
            {brand.name}
          </span>
        </a>
        <div className="hidden items-center gap-7 md:flex">
          {nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-ink-soft transition-colors hover:text-gold-deep"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-full bg-ink px-5 py-2 text-sm font-medium text-ivory transition-colors hover:bg-gold-deep"
          >
            {nav.cta}
          </a>
        </div>
      </nav>

      <div className="relative mx-auto max-w-6xl px-6 pb-20 pt-10 text-center md:pb-28 md:pt-16">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-deep">
          {hero.eyebrow}
        </p>
        <h1 className="mx-auto mt-5 max-w-3xl font-display text-5xl font-bold leading-tight text-ink md:text-6xl">
          {hero.heading}
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-ink-soft">{hero.subheading}</p>
        <p className="mt-4 font-display text-xl italic text-gold-deep">
          {brand.taglineMyanmar}
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="#demos"
            className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3 font-medium text-white transition-colors hover:bg-gold-deep"
          >
            {hero.ctaPrimary}
            <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href="#pricing"
            className="inline-flex items-center rounded-full border border-gold px-7 py-3 font-medium text-gold-deep transition-colors hover:bg-cream"
          >
            {hero.ctaSecondary}
          </a>
        </div>
        <p className="mt-6 text-sm text-ink-soft">{hero.note}</p>

        {/* decorative divider */}
        <div className="mx-auto mt-12 flex max-w-xs items-center gap-3" aria-hidden="true">
          <span className="h-px flex-1 bg-gold-soft" />
          <Heart className="h-4 w-4 text-gold" fill="currentColor" />
          <span className="h-px flex-1 bg-gold-soft" />
        </div>
      </div>
    </header>
  )
}
