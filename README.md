# Click the Vow — Digital Wedding Invitations

The website for **Click the Vow**, a wedding studio making digital wedding
invitations for Burmese couples in the USA (and other countries). Prices are
in US dollars only.

Built with Vite + React + TypeScript + Tailwind CSS 4 — the same stack as the
sister's wedding website, so nothing new to learn.

## ✏️ How to edit the text (most important!)

**Only ever edit one file: `src/content.ts`.**

Every word on the website — English and Burmese — lives in that one file.
No other file holds any display text. Change the words there, save, and the
whole site updates.

Example — to change the hero heading, open `src/content.ts` and find:

```ts
hero: {
  heading: 'Your wedding, in one beautiful link',
```

Change the text between the quotes:

```ts
hero: {
  heading: 'Your wedding, in one lovely link',
```

That is all. Do not edit the files in `src/components/` for wording — they
only read from `content.ts`.

The Burmese lines are marked with this comment — they are short drafts for
you to rewrite in your own natural Burmese:

```ts
// DRAFT — rewrite in your own natural Burmese
```

## 🔗 Before you launch: one thing to fill in

In `src/content.ts`, under `contact`, replace the placeholder Messenger link
with your real Facebook Page address:

```ts
messengerUrl: 'https://m.me/REPLACE-WITH-YOUR-PAGE',
```

For example: `messengerUrl: 'https://m.me/clickthevow',`

## 💻 Run it on your computer

```bash
npm install
npm run dev
```

Then open the link it prints (usually http://localhost:5173). Edit
`src/content.ts`, save, and the page updates by itself.

To check the production build works:

```bash
npm run build
```

## 🚀 Deploy it (Vercel, like the sister's site)

1. Create a **new GitHub repository** (e.g. `click-the-vow`) and push this
   project to it:
   ```bash
   git init
   git add .
   git commit -m "Click the Vow website"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/click-the-vow.git
   git push -u origin main
   ```
2. Go to [vercel.com](https://vercel.com) → **Add New → Project** →
   **Import** your `click-the-vow` repository. Leave the defaults
   (Framework: Vite, Build Command: `npm run build`, Output: `dist`) and
   click **Deploy**. You get a live `*.vercel.app` link.
3. **Add the custom domain:** in the Vercel project, go to
   **Settings → Domains** and add `clickthevow.com` (buy it first from a
   registrar such as Namecheap or Cloudflare if you have not already).
   Vercel shows you the DNS records to add at your registrar — add them,
   wait a few minutes, and `clickthevow.com` serves this site.

Every future `git push` to the repository re-deploys the site automatically.

## 📁 What is in this project

```
click-the-vow/
├── index.html                  # Page title + entry point
├── package.json                # Dependencies + scripts
├── vite.config.ts              # Vite + Tailwind setup
├── src/
│   ├── content.ts              # ★ ALL website text — edit only this file
│   ├── main.tsx                # App entry point
│   ├── index.css               # Ivory/gold theme
│   ├── App.tsx                 # Puts the sections together
│   └── components/
│       ├── Hero.tsx            # Top banner + navigation
│       ├── HowItWorks.tsx      # The 3 steps
│       ├── Tiers.tsx           # Pricing cards ($79 / $179 / $349)
│       ├── DemoShowcase.tsx    # Live demo invitations in phone frames
│       ├── Faq.tsx             # Questions + answers
│       ├── Contact.tsx         # Messenger button
│       └── Footer.tsx          # Bottom of the page
└── README.md
```

## 💰 Pricing (from `src/content.ts`)

| Tier | Price | Founding price (first 10 couples) |
| --- | --- | --- |
| Essential | $79 | $59 |
| Signature | $179 | $129 |
| Bespoke | $349 | $249 |

To change a price, edit the numbers in `src/content.ts` under `tiers`.

## Tier preview checks

Run `npm run check:previews` to check all three previews in English and
Burmese, tier section visibility, prices, map links, dress codes, and the
homepage/About route rendering. Run `npx tsc --noEmit` for type checks.

Invitation previews have a scoped ivory/gold design system so studio branding
changes do not change their palettes. Essential uses Classic Ivory as-is;
Signature uses Burmese Gold; Bespoke's blush/sage/gold styling is only an
example of a custom design.

RSVP forms are demos and send or save nothing. Signature/Bespoke sheet
collection requires a connected live invitation. QR blocks are explicitly
labeled placeholders. Guest photos only preview locally and are not uploaded.

This checkout contains the studio website and its previews; it does not contain
a separate `templates/invitation/` application or `src/config.ts` for one.
