import { ArrowUpRight, Smartphone, Languages, HeartHandshake, CalendarCheck } from 'lucide-react'
import { siteContent } from '../content'
const icons = [Smartphone, Languages, CalendarCheck, HeartHandshake]
export default function Studio() {
  const { studio } = siteContent
  return <section className="studio-intro"><div className="intro-heading"><p className="eyebrow">{studio.eyebrow}</p><h2>{studio.heading}</h2><p>{studio.description}</p><a className="text-link" href={studio.exploreUrl} target="_blank" rel="noopener noreferrer">{studio.explore}<ArrowUpRight size={16}/></a></div><div className="feature-grid">{studio.features.map((feature, i) => {const Icon = icons[i]; return <article key={feature.title}><Icon size={23} strokeWidth={1.4}/><h3>{feature.title}</h3><p>{feature.text}</p></article>})}</div></section>
}
