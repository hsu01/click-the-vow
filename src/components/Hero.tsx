import { ArrowRight, ArrowUpRight, Check, Heart, MousePointer2 } from 'lucide-react'
import Navigation from './Navigation'
import { Bow, Flower, Sparkle } from './StudioDoodles'
import { siteContent } from '../content'

export default function Hero() {
  const { brand, hero, studio } = siteContent
  return (
    <header className="studio-header">
      <Navigation />
      <div className="hero-layout">
        <div className="hero-copy">
          <p className="eyebrow"><span/> {hero.eyebrow}</p>
          <h1>{studio.heroLine}<br/><em>{studio.heroAccent}</em><Sparkle className="heading-sparkle"/></h1>
          <p className="hero-description">{hero.subheading}</p>
          <p className="burmese-line" lang="my">{brand.taglineMyanmar}</p>
          <div className="hero-actions"><a href={studio.exploreUrl} target="_blank" rel="noopener noreferrer" className="button button-dark">{hero.ctaPrimary}<ArrowUpRight size={18}/></a><a href="#pricing" className="text-link">{hero.ctaSecondary}<ArrowRight size={17}/></a></div>
          <div className="hero-assurances">{studio.assurances.map(item => <span key={item}><Check size={13}/>{item}</span>)}</div>
        </div>
        <div className="hero-art">
          <div className="art-orbit" aria-hidden="true"/>
          <Flower className="art-flower"/>
          <span className="art-caption">{studio.artCaption}</span>
          <div className="envelope-back" aria-hidden="true"/>
          <a className="invitation-postcard" href={studio.exploreUrl} target="_blank" rel="noopener noreferrer">
            <div className="postcard-toolbar"><span aria-hidden="true"><i/><i/><i/></span><span>{studio.cardLabel}</span><Heart size={13}/></div>
            <div className="postcard-inner">
              <Bow className="postcard-bow"/>
              <p className="postcard-eyebrow">{studio.cardEyebrow}</p>
              <p className="postcard-names">{studio.cardNameOne}<em>&</em>{studio.cardNameTwo}</p>
              <span className="postcard-divider" aria-hidden="true"/>
              <p className="postcard-message">{studio.cardMessage}</p>
              <span className="postcard-open">{studio.cardOpen}<ArrowUpRight size={15}/></span>
            </div>
          </a>
          <div className="love-stamp"><Heart size={19} fill="currentColor"/><span>{studio.stampLineOne}<br/>{studio.stampLineTwo}</span></div>
          <div className="art-cursor" aria-hidden="true"><MousePointer2 size={30} fill="currentColor"/><span>{studio.cursorNote}</span></div>
          <a className="art-note" href={studio.exploreUrl} target="_blank" rel="noopener noreferrer"><span className="note-mark">♡</span><span>{studio.artNote}<small>{studio.artNoteDetail}</small></span><ArrowUpRight size={20}/></a>
          <Sparkle className="art-sparkle"/>
        </div>
      </div>
      <div className="studio-strip">{studio.strip.map(item => <span key={item}><Heart size={12} aria-hidden="true"/>{item}</span>)}</div>
    </header>
  )
}
