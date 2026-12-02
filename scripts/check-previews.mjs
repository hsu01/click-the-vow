import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { build } from 'esbuild'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'

// Compile the actual components without starting a server or adding test dependencies.
const result = await build({
  stdin: { contents: "export { DemoInvitation } from './src/components/DemoShowcase'; export { siteContent } from './src/content'; export { default as App } from './src/App'", resolveDir: process.cwd(), loader: 'ts' },
  bundle: true, platform: 'node', format: 'cjs', packages: 'external', write: false,
})
const loaded = { exports: {} }
new Function('require', 'module', 'exports', result.outputFiles[0].text)(createRequire(import.meta.url), loaded, loaded.exports)
const { DemoInvitation, siteContent, App } = loaded.exports
const render = props => renderToStaticMarkup(React.createElement(DemoInvitation, props))
const { labels, burmeseLabels, couples } = siteContent.demos
for (const couple of couples) {
  for (const language of ['en', 'my']) {
    const html = render({ couple, initialLanguage: language })
    const text = language === 'en' ? labels : burmeseLabels
    for (const label of [text.dressCode, text.mapLink]) assert.ok(html.includes(label), `${couple.tierId}/${language}: missing ${label}`)
    assert.equal(html.includes('<form'), couple.tierId === 'premium')
    assert.ok(html.includes('https://www.google.com/maps/search/?api=1'))
    assert.equal(couple.timeline.length, 4)
    assert.ok(html.includes(language === 'en' ? labels.toggleToBurmese : labels.toggleToEnglish))
    for (const section of ['entourage', 'gifts']) assert.equal(html.includes(text[section]), couple.tierId !== 'essential', `${couple.tierId}/${language}: incorrect ${section} visibility`)
    for (const section of ['eventsTimeline', 'ourStory']) assert.equal(html.includes(text[section]), couple.tierId === 'premium', `${couple.tierId}/${language}: incorrect ${section} visibility`)
    if (couple.tierId === 'premium') {
      assert.equal(couple.story.length, 3)
      for (const number of [1, 2, 3]) assert.ok(html.includes(text.storyPhoto.replace('{number}', number)))
    }
    if (couple.tierId !== 'essential') {
      for (const label of [text.giftQrVenmo, text.giftQrZelle]) assert.ok(html.includes(label))
    }
    if (couple.tierId === 'premium') assert.ok(html.includes(language === 'en' ? siteContent.demos.rsvp.note : text.rsvpNote))
    console.log(`${couple.tierId}/${language}: sections, translations, map, dress code, RSVP disclaimer passed`)
  }
}
// Tier controls gate features even if higher-tier content is accidentally supplied.
const essentialWithExtras = { ...couples[2], tierId: 'essential' }
const guarded = render({ couple: essentialWithExtras })
for (const label of [labels.ourStory, labels.entourage, labels.gifts, labels.eventsTimeline]) assert.ok(!guarded.includes(label))
for (const path of ['/', '/about', '/about/']) {
  globalThis.window = { location: { pathname: path } }
  const html = renderToStaticMarkup(React.createElement(App))
  if (path === '/') assert.ok(!html.includes('id="tier-preview"'))
  assert.ok(html.includes(path === '/' ? 'id="pricing"' : 'id="about-title"'))
}
assert.deepEqual(siteContent.tiers.tiers.map(tier => [tier.price, tier.foundingPrice]), [[79, 59], [179, 129], [349, 249]])
console.log('Tier guards, prices, homepage, and About routes passed')
