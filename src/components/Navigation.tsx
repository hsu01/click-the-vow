import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { siteContent } from '../content'

type Props = { about?: boolean; language?: 'en' | 'my' }
export default function Navigation({ about = false, language = 'en' }: Props) {
  const [menuOpen, setMenuOpen] = useState(false)
  const { brand, nav, studio } = siteContent
  const labels = siteContent.about[language]
  const homeHref = (href: string) => about && href.startsWith('#') ? `/${href}` : href
  const links = nav.links.map((link, i) => ({ ...link, href: homeHref(link.href), label: about ? labels.navLinks[i] : link.label }))
  return <>
    <div className="announcement">{about ? labels.announcement : studio.announcement} <a href={homeHref('#pricing')}>{about ? labels.offerLink : studio.offerLink}<ArrowUpRight size={13}/></a></div>
    <nav className="studio-nav" aria-label={labels.navLabel}>
      <a href={homeHref('#top')} className="brand-lockup"><img src="/click-the-vow-logo.png" alt={brand.name}/><span>{brand.name}<small>{about ? labels.descriptor : studio.descriptor}</small></span></a>
      <div className="desktop-nav">{links.filter(link => !link.href.endsWith('#contact')).map(link => <a key={link.href} href={link.href} aria-current={about && link.href === '/about' ? 'page' : undefined}>{link.label}</a>)}<a className="button button-dark" href={homeHref('#contact')}>{about ? labels.navCta : nav.cta}<ArrowUpRight size={15}/></a></div>
      <button className="mobile-menu-button" aria-label={menuOpen ? labels.closeMenu : labels.openMenu} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
    </nav>
    {menuOpen && <div className="mobile-nav" id="mobile-navigation">{links.map(link => <a key={link.href} href={link.href} aria-current={about && link.href === '/about' ? 'page' : undefined} onClick={() => setMenuOpen(false)}>{link.label}</a>)}</div>}
  </>
}
