import { useEffect, useState } from 'react'
import { ArrowRight, ArrowUpRight, Heart, Languages } from 'lucide-react'
import { siteContent } from '../content'
import Navigation from './Navigation'
import Footer from './Footer'

export default function About() {
  const [language, setLanguage] = useState<'en' | 'my'>('en')
  const content = siteContent.about[language]
  useEffect(() => {
    const previousTitle = document.title
    const description = document.querySelector('meta[name="description"]')
    const previousDescription = description?.getAttribute('content') ?? ''
    document.title = content.title
    document.documentElement.lang = language
    description?.setAttribute('content', content.description)
    return () => {
      document.title = previousTitle
      document.documentElement.lang = 'en'
      description?.setAttribute('content', previousDescription)
    }
  }, [content, language])

  return <div id="top" className="about-page" lang={language}>
    <header className="studio-header"><Navigation about language={language}/></header>
    <main id="about-main">
      <section className="about-hero" aria-labelledby="about-title">
        <div className="about-language"><button className="text-link" onClick={() => setLanguage(language === 'en' ? 'my' : 'en')}><Languages size={16}/>{content.toggle}</button></div>
        <p className="eyebrow">{content.eyebrow}</p>
        <h1 id="about-title">{content.hero}</h1>
        <p className="about-intro">{content.intro}</p>
        <div className="about-flourish" aria-hidden="true"><span/><Heart size={18} strokeWidth={1}/><span/></div>
      </section>
      <section className="founder-section about-container" aria-labelledby="founder-title">
        <figure className="founder-portrait"><img src={siteContent.about.portrait} alt={content.portraitAlt} width="1200" height="1600"/><figcaption>{content.portraitCaption}</figcaption></figure>
        <div className="founder-copy"><p className="eyebrow">{content.meetLabel}</p><h2 id="founder-title">{content.meetHeading}</h2><p className="founder-lead">{content.meetText}</p><div className="founder-story"><p className="eyebrow">{content.storyLabel}</p><h3>{content.storyHeading}</h3><p>{content.storyText}</p><p className="story-signature">{content.storyEnd}</p></div></div>
      </section>
      <section className="about-values" aria-label={content.visionHeading}>
        <div className="about-container values-grid"><article><p className="eyebrow">{content.visionLabel}</p><h2>{content.visionHeading}</h2><p>{content.visionText}</p><p>{content.visionDetail}</p></article><article><p className="eyebrow">{content.homeLabel}</p><h2>{content.homeHeading}</h2><p>{content.homeText}</p><p>{content.homeDetail}</p></article></div>
      </section>
      <section className="about-project about-container" aria-labelledby="project-title">
        <div className="project-placeholder"><div className="project-window-dots" aria-hidden="true"><i/><i/><i/></div><div className="project-invitation"><Heart size={22} strokeWidth={1} aria-hidden="true"/><p className="eyebrow">{content.projectPlaceholder}</p><p className="project-names">{content.projectNames}</p><span className="project-rule" aria-hidden="true"/><p>{content.projectCaption}</p></div><p className="project-preview-note">{content.projectImageNote}</p></div>
        <div><p className="eyebrow">{content.projectLabel}</p><h2 id="project-title">{content.projectHeading}</h2><p>{content.projectText}</p><a className="text-link" href={siteContent.about.projectUrl} target="_blank" rel="noopener noreferrer">{content.projectLink}<ArrowUpRight size={17}/><span className="sr-only">{content.newTab}</span></a></div>
      </section>
      <section className="about-letter about-container"><p>{content.thanks}</p><span>{content.signoff}</span><p className="founder-signature">{content.signature}</p></section>
      <section className="about-closing" aria-labelledby="closing-title"><Heart size={23} strokeWidth={1} aria-hidden="true"/><h2 id="closing-title">{content.closing}</h2><div className="hero-actions"><a className="button button-dark" href="/#pricing">{content.collections}<ArrowRight size={17}/></a><a className="text-link" href="/#contact">{content.contact}<ArrowUpRight size={17}/></a></div></section>
    </main>
    <Footer language={language}/>
  </div>
}
