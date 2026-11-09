import { Heart } from 'lucide-react'
import { siteContent } from '../content'

export default function Footer({ language }: { language?: 'en' | 'my' }) {
  const { brand, footer } = siteContent
  const about = language ? siteContent.about[language] : undefined

  return (
    <footer className="bg-ink pb-10 pt-2 text-center text-ivory">
      <div className="mx-auto max-w-2xl px-6">
        <p className="flex items-center justify-center gap-2 font-display text-lg font-bold">
          <Heart className="h-4 w-4 text-gold" fill="currentColor" />
          {brand.name}
        </p>
        <p className="mt-3 text-sm text-ivory/70">{about?.footerLine ?? footer.line}</p>
        <p className="mt-2 text-xs text-ivory/50">{about?.footerNote ?? footer.note}</p>
      </div>
    </footer>
  )
}
