import { useEffect, useRef, useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import {
  CalendarDays,
  Camera,
  Clock,
  Gift,
  Heart,
  ImagePlus,
  Languages,
  MapPin,
  Users,
} from 'lucide-react'
import { siteContent } from '../content'
import type { DemoCouple } from '../content'

function useCountdown(dateISO: string) {
  const compute = () => {
    const diff = Math.max(0, new Date(dateISO).getTime() - Date.now())
    return {
      days: Math.floor(diff / 86_400_000),
      hours: Math.floor(diff / 3_600_000) % 24,
      minutes: Math.floor(diff / 60_000) % 60,
      seconds: Math.floor(diff / 1_000) % 60,
    }
  }
  const [left, setLeft] = useState(compute)
  useEffect(() => {
    const id = setInterval(() => setLeft(compute()), 1000)
    return () => clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dateISO])
  return left
}

function Countdown({ dateISO, lang }: { dateISO: string; lang: 'en' | 'my' }) {
  const left = useCountdown(dateISO)
  const my = siteContent.demos.burmeseLabels
  const countdownUnits =
    lang === 'my'
      ? [my.days, my.hours, my.minutes, my.seconds]
      : siteContent.demos.labels.countdownUnits
  const units: { value: number; label: string }[] = [
    { value: left.days, label: countdownUnits[0] },
    { value: left.hours, label: countdownUnits[1] },
    { value: left.minutes, label: countdownUnits[2] },
    { value: left.seconds, label: countdownUnits[3] },
  ]
  return (
    <div className="flex justify-center gap-2">
      {units.map((u) => (
        <div
          key={u.label}
          className="w-14 rounded-lg bg-ink px-1 py-2 text-center text-ivory"
        >
          <div className="font-display text-xl font-bold">
            {String(u.value).padStart(2, '0')}
          </div>
          <div className="text-[10px] uppercase tracking-wide text-gold-soft">
            {u.label}
          </div>
        </div>
      ))}
    </div>
  )
}

/** Gradient stand-in for a photo. Swap for the couple's real photo later. */
function PhotoPlaceholder({ label, tall }: { label: string; tall?: boolean }) {
  return (
    <div
      className={`flex items-center justify-center rounded-xl preview-photo text-center ${
        tall ? 'h-56' : 'h-32'
      }`}
    >
      <div className="px-3">
        <Camera className="mx-auto h-6 w-6 text-gold-deep" />
        <p className="mt-1 text-xs font-medium text-ink-soft">{label}</p>
      </div>
    </div>
  )
}

function DemoRsvp({ names, lang, tierId }: { names: string; lang: 'en' | 'my'; tierId: DemoCouple['tierId'] }) {
  const rsvp = siteContent.demos.rsvp
  const my = siteContent.demos.burmeseLabels
  const [submitted, setSubmitted] = useState(false)
  const [guestName, setGuestName] = useState('')
  const options = lang === 'my' ? [my.rsvpAccept, my.rsvpDecline] : rsvp.options
  const [attending, setAttending] = useState('accept')
  const basic = tierId === 'essential'

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const thanksTemplate = lang === 'my' ? my.rsvpThanks : rsvp.thanksTemplate
  const thanksNoNameTemplate =
    lang === 'my' ? my.rsvpThanksNoName : rsvp.thanksNoNameTemplate
  const thanks = guestName
    ? thanksTemplate.replace('{guest}', guestName).replace('{couple}', names)
    : thanksNoNameTemplate.replace('{couple}', names)

  return (
    <div className="rounded-xl bg-cream p-4">
      <h4 className="font-display text-lg font-bold text-ink">
        {lang === 'my' ? my.rsvpHeading : rsvp.heading}
      </h4>
      <p className="mt-1 text-xs text-ink-soft">
        {lang === 'my' ? (basic ? my.rsvpNoteBasic : my.rsvpNote) : (basic ? rsvp.noteBasic : rsvp.note)}
      </p>
      {submitted ? (
        <p role="status" className="mt-3 rounded-lg bg-sage/20 p-3 text-sm font-medium text-ink">
          {thanks}
        </p>
      ) : (
        <form onSubmit={onSubmit} className="mt-3 space-y-2">
          <input
            aria-label={lang === 'my' ? my.rsvpNamePlaceholder : rsvp.namePlaceholder}
            autoComplete="name"
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
            placeholder={lang === 'my' ? my.rsvpNamePlaceholder : rsvp.namePlaceholder}
            className="w-full rounded-lg border border-sand bg-white px-3 py-2 text-sm outline-none focus:border-gold"
          />
          <select
            aria-label={lang === 'my' ? my.attendance : siteContent.demos.labels.attendance}
            value={attending}
            onChange={(e) => setAttending(e.target.value)}
            className="w-full rounded-lg border border-sand bg-white px-3 py-2 text-sm outline-none focus:border-gold"
          >
            {options.map((option, index) => (
              <option key={index} value={index === 0 ? 'accept' : 'decline'}>{option}</option>
            ))}
          </select>
          <button
            type="submit"
            className="w-full rounded-full bg-gold py-2 text-sm font-medium text-white transition-colors hover:bg-gold-deep"
          >
            {lang === 'my' ? my.rsvpSubmit : rsvp.submit}
          </button>
        </form>
      )}
    </div>
  )
}

function GuestPhotoUpload({ note, lang }: { note: string; lang: 'en' | 'my' }) {
  const labels = siteContent.demos.labels
  const my = siteContent.demos.burmeseLabels
  const [photos, setPhotos] = useState<string[]>([])
  const photoUrls = useRef<string[]>([])
  useEffect(() => () => photoUrls.current.forEach(url => URL.revokeObjectURL(url)), [])

  const onFiles = (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? [])
    const urls = files.filter(file => file.type.startsWith('image/')).map(file => URL.createObjectURL(file))
    photoUrls.current.push(...urls)
    setPhotos(prev => [...prev, ...urls])
    e.target.value = ''
  }

  return (
    <div className="rounded-xl bg-cream p-4">
      <h4 className="flex items-center gap-2 font-display text-lg font-bold text-ink">
        <ImagePlus className="h-4 w-4 text-gold-deep" /> {lang === 'my' ? my.guestPhotos : labels.guestPhotos}
      </h4>
      <p className="mt-1 text-xs text-ink-soft">{note}</p>
      <label className="mt-3 block cursor-pointer rounded-xl border-2 border-dashed border-gold-soft bg-white p-4 text-center text-sm font-medium text-gold-deep hover:bg-ivory">
        {lang === 'my' ? my.tapToAddPhotos : labels.tapToAddPhotos}
        <input type="file" accept="image/*" multiple className="hidden" onChange={onFiles} />
      </label>
      {photos.length > 0 && (
        <div className="mt-3 grid grid-cols-3 gap-2">
          {photos.map((src) => (
            <img
              key={src}
              src={src}
              alt={lang === 'my' ? my.guestUploadAlt : labels.guestUploadAlt}
              className="h-20 w-full rounded-lg object-cover"
            />
          ))}
        </div>
      )}
    </div>
  )
}

export function DemoInvitation({ couple, initialLanguage = 'en' }: { couple: DemoCouple; initialLanguage?: 'en' | 'my' }) {
  const { burmeseLabels, labels } = siteContent.demos
  const [lang, setLang] = useState<'en' | 'my'>(initialLanguage)
  const isBespoke = couple.tierId === 'bespoke'
  const hasSignature = couple.tierId !== 'essential'

  const label = (en: string, my: string) => (lang === 'my' ? my : en)
  /** Couple content in Burmese when the toggle is on, English otherwise. */
  const myText = (en: string, my?: string) => (lang === 'my' && my ? my : en)

  return (
    <div lang={lang} data-tier={couple.tierId} className={`invitation-preview invitation-${couple.tierId} space-y-5 px-4 py-6 text-center`}>
      {/* cover */}
      <div className="invitation-cover">
        <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-gold-deep">
          {label(labels.coverLine, labels.coverLineMyanmar)}
        </p>
        <h3 className="mt-2 font-display text-3xl font-bold leading-tight text-ink">
          {couple.names}
        </h3>
        <p className="mt-1 text-sm text-ink-soft">{myText(couple.dateLabel, couple.dateLabelMy)}</p>
      </div>

      <PhotoPlaceholder label={label(labels.couplePhoto, burmeseLabels.couplePhoto)} tall />

      <button
        onClick={() => setLang(lang === 'en' ? 'my' : 'en')}
        className="mx-auto flex items-center gap-2 rounded-full border border-gold px-4 py-1.5 text-xs font-medium text-gold-deep hover:bg-cream"
      >
        <Languages className="h-3.5 w-3.5" />
        {lang === 'en' ? labels.toggleToBurmese : labels.toggleToEnglish}
      </button>

      {/* countdown */}
      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-ink-soft">
          {lang === 'my' ? burmeseLabels.countdown : labels.countdownHeading}
        </p>
        <Countdown dateISO={couple.dateISO} lang={lang} />
      </div>

      {/* venue */}
      <div className="rounded-xl bg-cream p-4">
        <p className="flex items-center justify-center gap-1.5 font-display text-lg font-bold text-ink">
          <MapPin className="h-4 w-4 text-gold-deep" />
          {label(labels.venue, burmeseLabels.venue)}
        </p>
        <p className="mt-1 text-sm text-ink">{couple.venue}</p>
        <p className="text-sm text-ink-soft">{couple.city}</p>
        <a className="mt-3 inline-block text-xs font-semibold text-gold-deep underline underline-offset-4" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${couple.venue}, ${couple.city}`)}`} target="_blank" rel="noopener noreferrer">{label(labels.mapLink, burmeseLabels.mapLink)}</a>
      </div>

      <div className="rounded-xl bg-cream p-4">
        <h4 className="font-display text-lg font-bold text-ink">{label(labels.dressCode, burmeseLabels.dressCode)}</h4>
        <p className="mt-2 text-xs text-ink-soft">{myText(couple.dressCode, couple.dressCodeMy)}</p>
      </div>

      {/* timeline */}
      <div className="text-left">
        <p className="text-center font-display text-lg font-bold text-ink">
          {label(labels.timelineHeading, burmeseLabels.timeline)}
        </p>
        <div className="mt-2 space-y-2">
          {couple.timeline.map((event) => (
            <div key={event.title} className="flex gap-3 rounded-xl bg-cream p-3">
              <span className="flex shrink-0 items-center gap-1 text-xs font-bold text-gold-deep">
                <Clock className="h-3.5 w-3.5" />
                {event.time}
              </span>
              <span>
                <span className="block text-sm font-semibold text-ink">{myText(event.title, event.titleMy)}</span>
                <span className="block text-xs text-ink-soft">{myText(event.detail, event.detailMy)}</span>
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* bespoke extra events */}
      {isBespoke && couple.events && (
        <div className="text-left">
          <p className="text-center font-display text-lg font-bold text-ink">
            <CalendarDays className="mr-1 inline h-4 w-4 text-gold-deep" />
            {label(labels.threeDays, burmeseLabels.threeDays)}
          </p>
          <div className="mt-2 space-y-2">
            {couple.events.map((event) => (
              <div key={event.title} className="rounded-xl bg-cream p-3">
                <p className="text-xs font-bold uppercase tracking-wide text-gold-deep">
                  {myText(event.date, event.dateMy)}
                </p>
                <p className="text-sm font-semibold text-ink">{myText(event.title, event.titleMy)}</p>
                <p className="text-xs text-ink-soft">{myText(event.detail, event.detailMy)}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* signature story + entourage + registry */}
      {hasSignature && couple.story.length > 0 && (
        <div className="text-left">
          <p className="text-center font-display text-lg font-bold text-ink">
            {label(labels.ourStory, burmeseLabels.ourStory)}
          </p>
          <div className="mt-2 space-y-3">
            {couple.story.map((m, index) => (
              <div key={m.year} className="space-y-2">
                <PhotoPlaceholder label={label(labels.storyPhoto, burmeseLabels.storyPhoto).replace('{number}', String(index + 1))} />
                <p className="text-xs font-bold text-gold-deep">{m.year}</p>
                <p className="text-sm font-semibold text-ink">{myText(m.title, m.titleMy)}</p>
                <p className="text-xs text-ink-soft">{myText(m.text, m.textMy)}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {hasSignature && couple.entourage.length > 0 && (
        <div className="rounded-xl bg-cream p-4 text-left">
          <p className="flex items-center justify-center gap-1.5 font-display text-lg font-bold text-ink">
            <Users className="h-4 w-4 text-gold-deep" /> {label(labels.entourage, burmeseLabels.entourage)}
          </p>
          <div className="mt-2 space-y-1.5">
            {couple.entourage.map((person) => (
              <p key={person.role} className="text-sm">
                <span className="font-semibold text-ink">{myText(person.role, person.roleMy)}: </span>
                <span className="text-ink-soft">{person.names}</span>
              </p>
            ))}
          </div>
        </div>
      )}

      {hasSignature && couple.registryNote && (
        <div className="rounded-xl bg-cream p-4">
          <p className="flex items-center justify-center gap-1.5 font-display text-lg font-bold text-ink">
            <Gift className="h-4 w-4 text-gold-deep" /> {label(labels.gifts, burmeseLabels.gifts)}
          </p>
          <p className="mt-1 text-xs text-ink-soft">{myText(couple.registryNote, couple.registryNoteMy)}</p>
          <div className="mt-3 grid grid-cols-2 gap-3">
            {[label(labels.giftQrVenmo, burmeseLabels.giftQrVenmo), label(labels.giftQrZelle, burmeseLabels.giftQrZelle)].map(text => <div key={text} className="flex min-h-24 items-center justify-center rounded-lg border border-dashed border-sand bg-white p-3 text-[10px] text-ink-soft">{text}</div>)}
          </div>
        </div>
      )}

      <DemoRsvp names={couple.names} lang={lang} tierId={couple.tierId} />

      {isBespoke && couple.photoBoothNote && (
        <div className="rounded-xl bg-cream p-4">
          <p className="flex items-center justify-center gap-1.5 font-display text-lg font-bold text-ink">
            <Camera className="h-4 w-4 text-gold-deep" /> {label(labels.photoBooth, burmeseLabels.photoBooth)}
          </p>
          <p className="mt-1 text-xs text-ink-soft">{myText(couple.photoBoothNote ?? '', couple.photoBoothNoteMy)}</p>
          <div className="mx-auto mt-3 flex h-20 w-20 items-center justify-center rounded-lg bg-white ring-1 ring-sand">
            <p className="px-2 text-center text-[10px] font-medium text-ink-soft">
              {label(labels.photoBoothQr, burmeseLabels.photoBoothQr)}
            </p>
          </div>
        </div>
      )}

      {isBespoke && couple.guestPhotosNote && (
        <GuestPhotoUpload
          note={myText(couple.guestPhotosNote, couple.guestPhotosNoteMy)}
          lang={lang}
        />
      )}

      <p className="flex items-center justify-center gap-1 pb-2 text-xs text-ink-soft">
        <Heart className="h-3 w-3 text-gold" fill="currentColor" />
        {couple.names} · {myText(couple.dateLabel, couple.dateLabelMy)}
      </p>
    </div>
  )
}

export default function DemoShowcase() {
  const { demos, tiers } = siteContent
  const [activeId, setActiveId] = useState<'essential' | 'signature' | 'bespoke'>(
    'signature',
  )
  const couple = demos.couples.find((c) => c.tierId === activeId) ?? demos.couples[0]
  const preview = demos.preview.tiers[activeId]
  const tier = tiers.tiers.find((t) => t.id === activeId) ?? tiers.tiers[0]

  return (
    <section id="demos" className="bg-cream py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-center font-display text-3xl font-bold text-ink md:text-4xl">
          {demos.heading}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-ink-soft">
          {demos.subheading}
        </p>

        {/* tier tabs */}
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {tiers.tiers.map((t) => (
            <button
              key={t.id}
              aria-pressed={activeId === t.id}
              aria-controls="tier-preview"
              onClick={() => setActiveId(t.id)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${
                activeId === t.id
                  ? 'bg-ink text-ivory'
                  : 'bg-white text-ink-soft ring-1 ring-sand hover:text-ink'
              }`}
            >
              {t.name} — ${t.foundingPrice}
            </button>
          ))}
        </div>

        <p className="mx-auto mt-5 max-w-2xl text-center text-xs text-ink-soft">{demos.preview.demoNotice}</p>
        <div id="tier-preview" className="mx-auto mt-8 flex max-w-4xl flex-col items-center gap-10 lg:flex-row lg:items-start">
          {/* phone frame */}
          <div className="w-full max-w-[340px] shrink-0 overflow-hidden rounded-[2.5rem] bg-white shadow-xl ring-8 ring-ink">
            <div className="flex items-center justify-center bg-ink py-2">
              <span className="h-5 w-24 rounded-full bg-ink-soft/40" aria-hidden="true" />
            </div>
            <div key={activeId} className="max-h-[620px] overflow-y-auto overscroll-contain" tabIndex={0} aria-label={siteContent.demos.labels.invitationPreview}>
              <DemoInvitation couple={couple} />
            </div>
          </div>

          {/* tier facts beside the phone */}
          <div className="w-full max-w-lg">
            {activeId === 'signature' && <p className="mb-3 text-xs font-semibold text-gold-deep">{demos.preview.popular}</p>}
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-deep">
              {couple.theme}
            </p>
            <h3 className="mt-1 font-display text-3xl font-bold text-ink">
              {tier.name} — {couple.names}
            </h3>
            <p className="mt-2 text-ink-soft">{couple.themeNote}</p>
            <p className="mt-3 text-sm font-medium text-ink">{preview.summary}</p>
            <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-gold-deep">{demos.preview.design}</p>
            <p className="mt-1 text-sm text-ink-soft">{preview.design}</p>
            <p className="mt-1 text-sm text-ink-soft">
              {couple.dateLabel} · {couple.venue}, {couple.city}
            </p>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="font-display text-3xl font-bold text-ink">
                ${tier.foundingPrice}
              </span>
              <span className="text-lg text-ink-soft line-through">${tier.price}</span>
              <span className="text-sm text-ink-soft">{tiers.currency}</span>
            </div>
            <p className="mt-5 text-xs font-semibold uppercase tracking-wide text-gold-deep">{demos.preview.includes}</p>
            <ul className="mt-3 space-y-2">
              {tier.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-ink-soft">
                  <Heart className="mt-0.5 h-4 w-4 shrink-0 text-gold" fill="currentColor" />
                  {f}
                </li>
              ))}
            </ul>
            {preview.excludes.length > 0 && <div className="mt-5 border-t border-sand pt-4"><p className="text-xs font-semibold uppercase tracking-wide text-ink-soft">{demos.preview.excludes}</p><ul className="mt-2 space-y-1">{preview.excludes.map(item => <li key={item} className="text-xs text-ink-soft">{item}</li>)}</ul></div>}
            <p className="mt-4 text-sm text-ink"><strong>{demos.preview.bestFor}: </strong>{tier.bestFor}</p>
            <p className="mt-4 text-sm text-ink-soft">
              {tier.delivery} · {tier.revisions} · {tier.liveFor}
            </p>
            <p className="mt-3 text-xs text-ink-soft">{tiers.foundingNote}</p>
            <p className="mt-3 text-xs text-ink-soft">{tiers.paymentNote}</p>
            <p className="mt-2 text-xs text-ink-soft">{tiers.wordingNote}</p>
            <p className="mt-4 text-xs italic text-gold-deep">{demos.preview.scrollHint}</p>
            <a
              href="#contact"
              className="mt-5 inline-block rounded-full bg-gold px-6 py-3 font-medium text-white transition-colors hover:bg-gold-deep"
            >
              {tiers.bookPrefix} {tier.name} — ${tier.foundingPrice}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
