import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import Navigation from './Navigation'
import { siteContent } from '../content'

export default function Hero() {
  const { brand, hero, studio } = siteContent
  return (
    <header className="studio-header">
      <Navigation />
      <div className="hero-layout">
        <div className="hero-copy">
          <p className="eyebrow"><span/> {hero.eyebrow}</p>
          <h1>{studio.heroLine}<br/><em>{studio.heroAccent}</em></h1>
          <p className="hero-description">{hero.subheading}</p>
          <p className="burmese-line" lang="my">{brand.taglineMyanmar}</p>
          <div className="hero-actions"><a href="#demos" className="button button-dark">{hero.ctaPrimary}<ArrowRight size={17}/></a><a href="#pricing" className="text-link">{hero.ctaSecondary}<ArrowUpRight size={16}/></a></div>
          <div className="hero-assurances">{studio.assurances.map(item => <span key={item}><Check size={13}/>{item}</span>)}</div>
        </div>
        <div className="hero-art">
          <span className="art-caption">{studio.artCaption}</span>
          <div className="logo-frame"><img src="/click-the-vow-logo.png" alt="Click the Vow — floral invitation, ribbon, and heart wax seal" /></div>
          <a className="art-note" href="#demos"><span className="note-mark">♡</span><span>{studio.artNote}<small>{studio.artNoteDetail}</small></span><ArrowUpRight size={20}/></a>
        </div>
      </div>
      <div className="studio-strip">{studio.strip.map((item, i) => <span key={item}>{i > 0 && <i aria-hidden="true">✧</i>}{item}</span>)}</div>
    </header>
  )
}
