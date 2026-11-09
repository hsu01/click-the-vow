/**
 * ============================================================
 * CLICK THE VOW — ALL WEBSITE TEXT LIVES IN THIS FILE ONLY
 * ------------------------------------------------------------
 * To change any words on the website — English or Burmese —
 * edit this file and nothing else. Every component on the site
 * reads its text from `siteContent` below.
 *
 * Example: to change the hero heading, edit
 *   hero.heading
 * ...and the whole site updates. No other file holds text.
 * ============================================================
 */

export interface Tier {
  id: 'essential' | 'signature' | 'bespoke';
  name: string;
  tagline: string;
  price: number;
  foundingPrice: number;
  delivery: string;
  revisions: string;
  liveFor: string;
  bestFor: string;
  features: string[];
}

export interface TimelineEvent {
  time: string;
  title: string;
  detail: string;
  /** DRAFT Burmese — rewrite in your own natural Burmese */
  titleMy?: string;
  detailMy?: string;
}

export interface DemoCouple {
  tierId: 'essential' | 'signature' | 'bespoke';
  names: string;
  dateLabel: string;
  dateLabelMy?: string;
  /** ISO date used by the live countdown timer, e.g. "2027-06-12T16:00:00" */
  dateISO: string;
  venue: string;
  city: string;
  theme: string;
  themeNote: string;
  dressCode: string;
  dressCodeMy?: string;
  timeline: TimelineEvent[];
  story: { year: string; title: string; text: string; titleMy?: string; textMy?: string }[];
  entourage: { role: string; names: string; roleMy?: string }[];
  registryNote: string;
  /** DRAFT Burmese — rewrite in your own natural Burmese */
  registryNoteMy?: string;
  events?: { date: string; dateMy?: string; title: string; detail: string; titleMy?: string; detailMy?: string }[];
  photoBoothNote?: string;
  photoBoothNoteMy?: string;
  guestPhotosNote?: string;
  guestPhotosNoteMy?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const siteContent = {
  brand: {
    name: 'Click the Vow',
    tagline: 'Digital wedding invitations, made with love',
    taglineMyanmar: 'မင်္ဂလာဖိတ်စာလေးတစ်စောင်၊ Link တစ်ခုတည်းနဲ့',
  },

  studio: {
    announcement: 'A little launch celebration — founding prices for our first 10 couples.',
    offerLink: 'Explore the collections',
    descriptor: 'DIGITAL WEDDING STUDIO',
    heroLine: 'A beautiful beginning.',
    heroAccent: 'One unforgettable link.',
    assurances: ['Made for your story', 'Mobile friendly', 'One-time payment'],
    artCaption: 'THOUGHTFULLY CRAFTED. JOYFULLY SHARED.',
    artNote: 'The invitation is just the beginning.',
    artNoteDetail: 'Discover your guests’ experience',
    strip: ['Made with love', 'Burmese + English options', 'Designed for every screen', 'Your day, all in one place'],
    eyebrow: 'A SMALL STUDIO. A PERSONAL APPROACH.',
    heading: 'All the little details. Beautifully together.',
    description: 'We turn your wedding details into a welcoming digital home for your celebration — easy to share, lovely to explore, and thoughtfully made for the people you love.',
    explore: 'Experience a sample invitation',
    features: [
      { title: 'Open. Smile. You’re invited.', text: 'One link opens right on your guests’ phones. No downloads, accounts, or complicated steps.' },
      { title: 'In the words that feel like home.', text: 'Burmese and English invitations in every tier help bring your families together.' },
      { title: 'A little less wedding admin.', text: 'Keep the venue, schedule, dress code, and RSVP in one place so guests know what to expect.' },
      { title: 'A real person, every step.', text: 'Share your ideas with us, review your invitation, and refine the details before it goes live.' },
    ],
  },

  about: {
    portrait: '/hsu-founder.jpg',
    projectUrl: 'https://thinzarandhein.com',
    en: {
      title: 'About Hsu — Click the Vow',
      description: 'Meet Hsu, the founder of Click the Vow, and discover the family wedding that inspired a digital wedding invitation studio.',
      eyebrow: 'ABOUT THE FOUNDER',
      hero: 'A little love, behind every click.',
      intro: 'A personal beginning. A thoughtful purpose. A little piece of my heart in every invitation.',
      meetLabel: 'MEET THE FOUNDER',
      meetHeading: "Hi, I’m Hsu!",
      meetText: 'I’m a Computer Science student at the University of Washington with a love for both technology and design.',
      portraitAlt: 'Hsu, founder of Click the Vow, standing in front of a lush green plant wall.',
      portraitCaption: 'Hsu · Founder & designer, Click the Vow',
      storyLabel: '01 / THE BEGINNING',
      storyHeading: 'How It All Started',
      storyText: 'Click the Vow started with a personal project — creating a wedding invitation website for my older sister’s wedding. What began as a little way to contribute to her special day turned into something I genuinely loved doing.',
      storyEnd: 'That’s how Click the Vow came to life.',
      visionLabel: '02 / THE VISION',
      visionHeading: 'Why Click the Vow',
      visionText: 'I realized that wedding invitations could be more than just a card. They could be a beautiful, interactive space where couples share their story, celebrate their love, and bring all their wedding details together in one place.',
      visionDetail: 'Every invitation is thoughtfully designed and personalized, because I believe the little details are what make each love story special.',
      homeLabel: '03 / MY ROOTS',
      homeHeading: 'A Touch of Home',
      homeText: 'As someone from Myanmar living in the US, I also wanted to create something for Burmese couples who want to celebrate their traditions while embracing a modern, digital experience.',
      homeDetail: 'With Burmese-English invitations, I hope to help couples share their joy in the languages that feel like home — and bring the people they love a little closer.',
      projectLabel: 'THE FIRST CHAPTER',
      projectHeading: 'Where It Began',
      projectText: 'My older sister’s wedding website was the first chapter of this story. A personal project made with love, and the spark that inspired Click the Vow.',
      projectNames: 'Thinzar & Hein',
      projectCaption: 'A family celebration. The beginning of a studio.',
      projectPlaceholder: 'A glimpse of the first invitation',
      projectImageNote: 'Wedding website preview coming soon',
      projectLink: 'Visit their wedding website',
      newTab: '(opens in a new tab)',
      thanks: 'Thank you for being here, and for letting me be a small part of your big day.',
      signoff: 'With love,',
      signature: 'Hsu ♡',
      closing: 'Every love story deserves a beautiful beginning.',
      collections: 'Explore Collections',
      contact: 'Let’s talk about your day',
      toggle: 'မြန်မာ — Read in Burmese',
      navLabel: 'Main navigation',
      openMenu: 'Open navigation',
      closeMenu: 'Close navigation',
      navLinks: ['How it works', 'Pricing', 'See demos', 'FAQ', 'About', 'Contact'],
      navCta: 'Book yours',
      descriptor: 'DIGITAL WEDDING STUDIO',
      announcement: 'A little launch celebration — founding prices for our first 10 couples.',
      offerLink: 'Explore the collections',
      footerLine: 'Click the Vow — digital wedding invitations, made with love for Burmese couples in the USA and around the world.',
      footerNote: 'Prices in US dollars. One payment, no subscription.',
    },
    my: {
      title: 'Hsu အကြောင်း — Click the Vow',
      description: 'Click the Vow ကို စတင်ခဲ့သူ Hsu နဲ့ ဒီခရီးလေးရဲ့ အစဖြစ်ခဲ့တဲ့ အစ်မရဲ့ မင်္ဂလာဖိတ်စာအကြောင်း သိကြရအောင်။',
      eyebrow: 'ဖန်တီးသူရဲ့ အကြောင်း',
      hero: 'Click တိုင်းရဲ့ နောက်ကွယ်မှာ ချစ်ခြင်းမေတ္တာလေး ရှိတယ်။',
      intro: 'ကိုယ်ပိုင်အမှတ်တရလေးကနေ စတင်ခဲ့ပြီး ဖိတ်စာတိုင်းကို စိတ်ရင်းနဲ့ ဖန်တီးပေးချင်တဲ့ ဆန္ဒလေးပါ။',
      meetLabel: 'ဖန်တီးသူနဲ့ မိတ်ဆက်ပါရစေ',
      meetHeading: 'မင်္ဂလာပါ၊ Hsu ပါ!',
      meetText: 'University of Washington မှာ Computer Science သင်ယူနေတဲ့ ကျောင်းသူတစ်ယောက်ပါ။ နည်းပညာနဲ့ ဒီဇိုင်းနှစ်ခုလုံးကို ဝါသနာပါပါတယ်။',
      portraitAlt: 'စိမ်းလန်းတဲ့ အပင်နံရံရှေ့မှာ ရပ်နေတဲ့ Click the Vow ကို စတင်ဖန်တီးသူ Hsu။',
      portraitCaption: 'Hsu · Click the Vow ကို စတင်ဖန်တီးသူနှင့် ဒီဇိုင်နာ',
      storyLabel: '၀၁ / အစပြုခဲ့ပုံ',
      storyHeading: 'ဒီခရီးလေးရဲ့ အစ',
      storyText: 'Click the Vow ရဲ့ အစကတော့ အစ်မကြီးရဲ့ မင်္ဂလာပွဲအတွက် ဖိတ်စာဝဘ်ဆိုက်လေး ဖန်တီးပေးခဲ့တာပါ။ အစ်မရဲ့ နေ့ထူးနေ့မြတ်မှာ တတ်နိုင်တဲ့ဘက်က ပါဝင်ပေးချင်လို့ စလုပ်ခဲ့ရာကနေ ကိုယ်တကယ် နှစ်သက်တဲ့ အလုပ်လေးတစ်ခု ဖြစ်လာခဲ့တယ်။',
      storyEnd: 'ဒီလိုနဲ့ပဲ Click the Vow လေး ပေါ်လာခဲ့တာပါ။',
      visionLabel: '၀၂ / ရည်ရွယ်ချက်',
      visionHeading: 'ဘာကြောင့် Click the Vow လဲ',
      visionText: 'မင်္ဂလာဖိတ်စာဆိုတာ ကတ်လေးတစ်ကတ်ထက် ပိုဖြစ်နိုင်တယ်ဆိုတာ သတိထားမိခဲ့တယ်။ ချစ်သူနှစ်ဦးရဲ့ ဇာတ်လမ်းကို မျှဝေဖို့၊ ချစ်ခြင်းကို အတူဆင်နွှဲဖို့၊ မင်္ဂလာပွဲအကြောင်း သိချင်တာတွေကို တစ်နေရာတည်းမှာ ကြည့်နိုင်ဖို့ လှပပြီး အပြန်အလှန် အသုံးပြုနိုင်တဲ့ နေရာလေး ဖြစ်နိုင်ပါတယ်။',
      visionDetail: 'အသေးစိတ်လေးတွေကပဲ အချစ်ဇာတ်လမ်းတစ်ခုစီကို ထူးခြားစေတာလို့ ယုံကြည်တဲ့အတွက် ဖိတ်စာတိုင်းကို စုံတွဲတစ်တွဲချင်းစီနဲ့ လိုက်ဖက်အောင် သေချာစဉ်းစားပြီး ဖန်တီးပေးပါတယ်။',
      homeLabel: '၀၃ / ကိုယ့်အမြစ်ကို မမေ့ဘဲ',
      homeHeading: 'အိမ်ရဲ့ အငွေ့အသက်လေး',
      homeText: 'မြန်မာပြည်ကနေ အမေရိကန်မှာ လာနေတဲ့သူတစ်ယောက်အနေနဲ့ ကိုယ့်ရိုးရာဓလေ့တွေကို တန်ဖိုးထားရင်း ခေတ်မီတဲ့ ဒစ်ဂျစ်တယ်အတွေ့အကြုံလေး ရချင်တဲ့ မြန်မာစုံတွဲတွေအတွက်လည်း တစ်ခုခု ဖန်တီးပေးချင်ခဲ့တယ်။',
      homeDetail: 'မြန်မာ-အင်္ဂလိပ် နှစ်ဘာသာ ဖိတ်စာလေးတွေကတစ်ဆင့် ရင်းနှီးနွေးထွေးတဲ့ ဘာသာစကားတွေနဲ့ ပျော်ရွှင်မှုကို မျှဝေနိုင်ပြီး ချစ်ရသူတွေ ပိုနီးကပ်လာစေဖို့ မျှော်လင့်ပါတယ်။',
      projectLabel: 'ပထမဆုံး အခန်းလေး',
      projectHeading: 'အားလုံး စတင်ခဲ့တဲ့ နေရာ',
      projectText: 'အစ်မကြီးရဲ့ မင်္ဂလာဝဘ်ဆိုက်လေးက ဒီဇာတ်လမ်းရဲ့ ပထမဆုံး အခန်းပါ။ ချစ်ခြင်းမေတ္တာနဲ့ ဖန်တီးခဲ့တဲ့ ကိုယ်ပိုင်လက်ရာလေးကနေ Click the Vow ကို စတင်ဖို့ စိတ်ကူးရခဲ့တာပါ။',
      projectNames: 'Thinzar & Hein',
      projectCaption: 'မိသားစုရဲ့ ပျော်ရွှင်စရာနေ့လေးကနေ စတူဒီယိုတစ်ခုရဲ့ အစ။',
      projectPlaceholder: 'ပထမဆုံး ဖိတ်စာလေးရဲ့ အမှတ်တရ',
      projectImageNote: 'မင်္ဂလာဝဘ်ဆိုက် ပုံရိပ်လေးကို မကြာမီ ထည့်ပေးပါမယ်',
      projectLink: 'သူတို့ရဲ့ မင်္ဂလာဝဘ်ဆိုက်ကို ကြည့်မယ်',
      newTab: '(တက်ဘ်အသစ်မှာ ဖွင့်ပါမယ်)',
      thanks: 'ဒီနေရာလေးကို လာရောက်ကြည့်ပေးလို့ ကျေးဇူးတင်ပါတယ်။ သင်တို့ရဲ့ နေ့ထူးနေ့မြတ်မှာ တစ်စိတ်တစ်ပိုင်း ပါဝင်ခွင့်ရတဲ့အတွက်လည်း ဝမ်းသာပါတယ်။',
      signoff: 'ချစ်ခြင်းများစွာဖြင့်၊',
      signature: 'Hsu ♡',
      closing: 'အချစ်ဇာတ်လမ်းတိုင်းမှာ လှပတဲ့ အစလေးတစ်ခု ရှိသင့်ပါတယ်။',
      collections: 'ဖိတ်စာပုံစံများ ကြည့်မယ်',
      contact: 'သင်တို့ရဲ့ နေ့ထူးနေ့မြတ်အကြောင်း ပြောပြပါ',
      toggle: 'English — Read in English',
      navLabel: 'အဓိက လမ်းညွှန်',
      openMenu: 'မီနူးဖွင့်မယ်',
      closeMenu: 'မီနူးပိတ်မယ်',
      navLinks: ['မှာယူပုံ အဆင့်ဆင့်', 'စျေးနှုန်းများ', 'နမူနာများ', 'သိလိုသည်များ', 'ဖန်တီးသူအကြောင်း', 'ဆက်သွယ်ရန်'],
      navCta: 'ဖိတ်စာ အပ်မယ်',
      descriptor: 'ဒစ်ဂျစ်တယ် မင်္ဂလာဖိတ်စာ စတူဒီယို',
      announcement: 'စတင်ဖွင့်လှစ်တဲ့ အထိမ်းအမှတ် — ပထမဆုံး စုံတွဲ ၁၀ တွဲအတွက် အထူးစျေးနှုန်းများ။',
      offerLink: 'ဖိတ်စာ အစီအစဉ်များ ကြည့်မယ်',
      footerLine: 'Click the Vow — အမေရိကန်နဲ့ ကမ္ဘာတစ်ဝန်းက မြန်မာစုံတွဲတွေအတွက် ချစ်ခြင်းမေတ္တာနဲ့ ဖန်တီးထားတဲ့ ဒစ်ဂျစ်တယ် မင်္ဂလာဖိတ်စာများ။',
      footerNote: 'စျေးနှုန်းများကို အမေရိကန်ဒေါ်လာဖြင့် ဖော်ပြထားပါတယ်။ တစ်ကြိမ်သာ ပေးချေရပြီး လစဉ်ကြေး မရှိပါ။',
    },
  },

  nav: {
    links: [
      { label: 'How it works', href: '#how-it-works' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'See demos', href: '#demos' },
      { label: 'FAQ', href: '#faq' },
      { label: 'About', href: '/about' },
      { label: 'Contact', href: '#contact' },
    ],
    cta: 'Book yours',
  },

  hero: {
    eyebrow: 'For your people. For your once-in-a-lifetime day.',
    heading: 'Your wedding, in one beautiful link',
    subheading:
      'Digital wedding invitations with the warmth of a personal letter. Your story, celebration details, and guest replies — brought together in one beautiful place.',
    ctaPrimary: 'See live demos',
    ctaSecondary: 'See pricing',
    note: 'Made by hand for each couple — no templates sent as files, no apps to download.',
  },

  howItWorks: {
    heading: 'How it works',
    subheading: 'Three easy steps from first message to your guests replying.',
    stepLabel: 'Step',
    steps: [
      {
        title: 'Pick your tier',
        text: 'Choose Essential, Signature, or Bespoke. Message us on Facebook and tell us your date — we hold your spot with a 50% deposit.',
      },
      {
        title: 'Send your details',
        text: 'Your names, date, venue, photos, and story — in plain words, in English, Burmese, or both. We build your invitation around them.',
      },
      {
        title: 'Share one link',
        text: 'Send your link by Messenger, text, or email. Guests open it, read everything, and reply — no app, no account, no paper.',
      },
    ],
  },

  tiers: {
    heading: 'Find the invitation that feels like you',
    subheading:
      'One payment, no subscription. Founding prices for our first 10 couples — after that, regular prices apply.',
    // DRAFT — rewrite in your own natural Burmese
    headingMyanmar: 'စျေးနှုန်းများ',
    foundingNote: 'Founding offer — first 10 couples only',
    paymentNote: 'Prices in USD only. 50% deposit / 50% before the live link. Zelle or Venmo in the US; Wise in USD for other countries.',
    wordingNote: 'Wording changes — names, times, and spellings — are always free until the day.',
    mostPopular: 'Most popular',
    currency: 'USD',
    choosePrefix: 'Choose',
    bookPrefix: 'Book',
    tiers: [
      {
        id: 'essential',
        name: 'Essential',
        tagline: 'Beautiful and simple — everything you need in one page.',
        price: 79,
        foundingPrice: 59,
        delivery: 'Ready in 3–5 days',
        revisions: '1 revision round',
        liveFor: 'Live for 6 months',
        bestFor: 'Couples who want it simple and fast.',
        features: [
          'One-page invitation in Classic Ivory — theme as-is',
          'Your names, date, photo, and countdown',
          'Venue, map link, and dress code',
          'Day timeline',
          'Simple RSVP form',
          'Burmese + English toggle',
          'One link to share with all your guests',
        ],
      },
      {
        id: 'signature',
        name: 'Signature',
        tagline: 'The full invitation — the one most couples choose.',
        price: 179,
        foundingPrice: 129,
        delivery: 'Ready in 7–10 days',
        revisions: '2 revision rounds',
        liveFor: 'Live for 12 months',
        bestFor: 'Most couples — the complete version.',
        features: [
          'Everything in Essential',
          'Our Story with photos — 3 chapters',
          'Gift and registry QR codes — Venmo / Zelle',
          'Entourage section',
          'Colors matched to your wedding palette',
          'Burmese + English version',
          'RSVP replies collected in a sheet for you',
        ],
      },
      {
        id: 'bespoke',
        name: 'Bespoke',
        tagline: 'Designed from scratch — a piece no other couple will have.',
        price: 349,
        foundingPrice: 249,
        delivery: 'Ready in 2–3 weeks',
        revisions: '3 revision rounds',
        liveFor: 'Live for 12 months',
        bestFor: 'Couples who want something truly their own.',
        features: [
          'Everything in Signature',
          'Fully custom design, not a theme',
          'Multi-day events — engagement, wedding, farewell brunch',
          'Photo-booth QR for your guests',
          'Guest photo upload gallery',
          'Priority delivery',
        ],
      },
    ] as Tier[],
  },

  demos: {
    heading: 'A little preview of your big day',
    subheading:
      'Three sample invitations, one per tier. These are fictional couples, so you can see exactly what your guests will see.',
    preview: {
      includes: 'Included in this tier',
      excludes: 'Not included',
      design: 'Design approach',
      bestFor: 'Best for',
      demoNotice: 'Interactive sample only. RSVP replies are not sent or saved to a sheet. QR blocks are placeholders. Guest photos stay in this browser preview and are not uploaded.',
      scrollHint: 'Scroll inside the invitation to explore every section.',
      popular: 'Most popular',
      tiers: {
        essential: {
          design: 'Classic Ivory, as-is. Ivory and cream lead with soft, minimal gold. No palette matching.',
          summary: 'One page, one celebration, and a simple RSVP.',
          excludes: ['Our Story', 'Entourage', 'Registry / gift QR codes', 'Palette matching', 'RSVP replies collected in a sheet'],
        },
        signature: {
          design: 'Burmese Gold on ivory and cream, with gold and deep gold leading. Colors matched to your own wedding palette.',
          summary: 'The full invitation: your story, your people, your gifts, and RSVP replies collected in a sheet.',
          excludes: ['Design from scratch', 'Multi-day events', 'Photo-booth QR', 'Guest photo uploads', 'Priority delivery'],
        },
        bespoke: {
          design: 'Designed from scratch around your story, venue, and photos. Blush, sage, and gold are only this demo’s look — Bespoke has no fixed palette.',
          summary: 'A fully custom design with multi-day celebrations, guest participation, and priority delivery.',
          excludes: [],
        },
      },
    },
    couples: [
      {
        tierId: 'essential',
        names: 'Thiri & Aung',
        dateLabel: 'Saturday, June 12, 2027',
        dateLabelMy: '၂၀၂၇ ခုနှစ်၊ ဇွန်လ ၁၂ ရက်၊ စနေနေ့',
        dateISO: '2027-06-12T16:00:00',
        venue: 'The Garden House',
        city: 'San Jose, California',
        theme: 'Classic Ivory',
        themeNote: 'Clean, bright, and timeless.',
        dressCode: 'Garden formal — soft colors, no white please.',
        dressCodeMy: 'ဥယျာဉ်မင်္ဂလာပွဲနဲ့ လိုက်ဖက်တဲ့ ပွဲတက်ဝတ်စုံ၊ အရောင်နုနုလေးတွေ ဝတ်ပေးပါနော်။ အဖြူရောင်တော့ ရှောင်ပေးပါ။',
        timeline: [
          { time: '4:00 PM', title: 'Guests arrive', detail: 'Welcome drinks and soft music in the garden.', titleMy: 'ဧည့်သည်များ ရောက်လာခြင်း', detailMy: 'ဥယျာဉ်တွင် ကြိုဆိုဧည့်ခံခြင်း' },
          { time: '4:30 PM', title: 'Wedding ceremony', detail: 'We exchange our vows under the trees.', titleMy: 'မင်္ဂလာပွဲ', detailMy: 'သစ်ပင်များအောက်၌ သစ္စာဆိုခြင်း' },
          { time: '6:00 PM', title: 'Reception begins', detail: 'Dinner, toasts, and dancing inside.', titleMy: 'ဧည့်ခံပွဲ စတင်ခြင်း', detailMy: 'ညစာ၊ ဂုဏ်ပြုစကားများနှင့် အက' },
          { time: '7:00 PM', title: 'First dance', detail: 'Our first dance as husband and wife.', titleMy: 'ပထမဆုံး အက', detailMy: 'လင်မယားအဖြစ် ပထမဆုံး အက' },
        ],
        story: [],
        entourage: [],
        registryNote: '',
      },
      {
        tierId: 'signature',
        names: 'May & Htet',
        dateLabel: 'Saturday, July 24, 2027',
        dateLabelMy: '၂၀၂၇ ခုနှစ်၊ ဇူလိုင်လ ၂၄ ရက်၊ စနေနေ့',
        dateISO: '2027-07-24T16:00:00',
        venue: 'The Grand Hall',
        city: 'Los Angeles, California',
        theme: 'Burmese Gold',
        themeNote: 'Warm gold, deep and elegant — made for Burmese weddings.',
        dressCode: 'Formal — gold and jewel tones welcome, no white please.',
        dressCodeMy: 'ပွဲတက်ဝတ်စုံ ဝတ်ပေးပါနော်။ ရွှေရောင်နဲ့ ကျောက်မျက်ရတနာအရောင်လေးတွေ ဝတ်လာနိုင်ပါတယ်။ အဖြူရောင်တော့ ရှောင်ပေးပါ။',
        timeline: [
          { time: '4:00 PM', title: 'Guests arrive', detail: 'Welcome drinks and soft music.', titleMy: 'ဧည့်သည်များ ရောက်လာခြင်း', detailMy: 'ကြိုဆိုဧည့်ခံခြင်း' },
          { time: '4:30 PM', title: 'Wedding ceremony', detail: 'Vows and blessings with our families.', titleMy: 'မင်္ဂလာပွဲ', detailMy: 'မိသားစုများနှင့် သစ္စာဆိုခြင်းနှင့် ဆုတောင်းခြင်း' },
          { time: '5:30 PM', title: 'Cocktail hour', detail: 'Drinks, appetizers, and photos.', titleMy: 'ကော့တေးလ် အချိန်', detailMy: 'အဖျော်ယမကာများနှင့် ဓာတ်ပုံများ' },
          { time: '6:30 PM', title: 'Reception & dinner', detail: 'Dinner, speeches, and dancing.', titleMy: 'ဧည့်ခံပွဲနှင့် ညစာ', detailMy: 'ညစာ၊ မိန့်ခွန်းများနှင့် အက' },
        ],
        story: [
          { year: '2021', title: 'Where it all began', text: 'A first coffee that turned into a long walk, and a long walk that turned into everything.', titleMy: 'အစပြုခဲ့ခြင်း', textMy: 'ကော်ဖီတစ်ခွက်ကနေ စခဲ့တဲ့ ဇာတ်လမ်း' },
          { year: '2024', title: 'The question', text: 'One quiet evening, one ring, and the easiest yes of our lives.', titleMy: 'မေးခွန်း', textMy: 'တိတ်ဆိတ်တဲ့ ညတစ်ည၊ လက်စွပ်တစ်ကွင်း' },
          { year: '2027', title: 'The day we say yes', text: 'Now we get to celebrate it with everyone we love.', titleMy: 'လက်ခံတဲ့ နေ့', textMy: 'ချစ်ရသူများနဲ့အတူ ကျင်းပမယ့် နေ့' },
        ],
        entourage: [
          { role: 'Parents of the bride', names: 'U Kyaw Min & Daw Hla Hla', roleMy: 'သတို့သမီး၏ မိဘများ' },
          { role: 'Parents of the groom', names: 'U Aung Thu & Daw May Khaing', roleMy: 'သတို့သား၏ မိဘများ' },
          { role: 'Maid of honor', names: 'Thandar Soe', roleMy: 'သတို့သမီး အရံ' },
          { role: 'Best man', names: 'Zaw Htet', roleMy: 'သတို့သား အရံ' },
        ],
        registryNote:
          'Your presence is the greatest gift. If you would like to give, a contribution toward our future together would mean the world.',
        registryNoteMy:
          'သင်တို့ ရောက်လာခြင်းကပင် အကောင်းဆုံး လက်ဆောင်ပါ။ ပေးချင်ပါက ကျွန်ုပ်တို့ အနာဂတ်အတွက် ကူညီပေးနိုင်ပါတယ်။',
      },
      {
        tierId: 'bespoke',
        names: 'Su & Kyaw',
        dateLabel: 'Saturday, September 18, 2027',
        dateLabelMy: '၂၀၂၇ ခုနှစ်၊ စက်တင်ဘာလ ၁၈ ရက်၊ စနေနေ့',
        dateISO: '2027-09-18T16:00:00',
        venue: 'The Rosewood Estate',
        city: 'Seattle, Washington',
        theme: 'Custom — made for Su & Kyaw',
        themeNote: 'A one-of-a-kind design, drawn around their story.',
        dressCode: 'Black tie optional — come as your most elegant self.',
        dressCodeMy: 'ညစာစားပွဲတက် ဝတ်စုံကို နှစ်သက်သလို ရွေးဝတ်နိုင်ပါတယ်။ ကိုယ့်စိတ်ကြိုက် အလှဆုံး ပြင်ဆင်လာခဲ့ပါနော်။',
        timeline: [
          { time: '4:00 PM', title: 'Guests arrive', detail: 'Champagne on the terrace.', titleMy: 'ဧည့်သည်များ ရောက်လာခြင်း', detailMy: 'လသာဆောင်၌ ရှမ်ပိန်' },
          { time: '4:30 PM', title: 'Wedding ceremony', detail: 'Vows in the rose garden.', titleMy: 'မင်္ဂလာပွဲ', detailMy: 'နှင်းဆီဥယျာဉ်၌ သစ္စာဆိုခြင်း' },
          { time: '6:00 PM', title: 'Reception begins', detail: 'Dinner under the lights.', titleMy: 'ဧည့်ခံပွဲ စတင်ခြင်း', detailMy: 'မီးရောင်အောက်၌ ညစာ' },
          { time: '8:00 PM', title: 'Cake & dancing', detail: 'Cake cutting, then the dance floor opens.', titleMy: 'ကိတ်မုန့်နှင့် အက', detailMy: 'ကိတ်ခွဲပြီးနောက် အကစတင်ခြင်း' },
        ],
        story: [
          { year: '2019', title: 'A rainy first meeting', text: 'One shared umbrella, one long conversation, and the rest is history.', titleMy: 'မိုးရွာတဲ့နေ့က ပထမဆုံး တွေ့ဆုံခြင်း', textMy: 'ထီးတစ်လက်ကို မျှဝေသုံးခဲ့ခြင်း' },
          { year: '2023', title: 'Across the country', text: 'Two cities, a thousand calls, and a love that only grew.', titleMy: 'နိုင်ငံအနှံ့', textMy: 'မြို့နှစ်မြို့၊ ဖုန်းအကြိမ်ရေ ထောင်ချီ' },
          { year: '2026', title: 'She said yes', text: 'On a quiet beach at sunset — the start of forever.', titleMy: 'သူမ လက်ခံခဲ့သည်', textMy: 'နေဝင်ချိန် ကမ်းခြေမှာ' },
        ],
        entourage: [
          { role: 'Parents of the bride', names: 'U Than Htun & Daw Khin Myo', roleMy: 'သတို့သမီး၏ မိဘများ' },
          { role: 'Parents of the groom', names: 'U Myo Zaw & Daw Nwe Nwe', roleMy: 'သတို့သား၏ မိဘများ' },
          { role: 'Maid of honor', names: 'Ei Phyu', roleMy: 'သတို့သမီး အရံ' },
          { role: 'Best man', names: 'Kaung Sithu', roleMy: 'သတို့သား အရံ' },
        ],
        registryNote:
          'Your presence is the greatest gift. If you would like to honor us with a gift, a contribution toward our future together would mean so much.',
        registryNoteMy:
          'သင်တို့ ရောက်လာခြင်းကပင် အကောင်းဆုံး လက်ဆောင်ပါ။ ပေးချင်ပါက ကျွန်ုပ်တို့ အနာဂတ်အတွက် ကူညီပေးနိုင်ပါတယ်။',
        events: [
          { date: 'Friday, September 17', dateMy: 'စက်တင်ဘာလ ၁၇ ရက်၊ သောကြာနေ့', title: 'Engagement ceremony', detail: 'A small family blessing and ring exchange at home.', titleMy: 'စေ့စပ်ပွဲ', detailMy: 'အိမ်၌ မိသားစု ဆုတောင်းခြင်းနှင့် လက်စွပ်လဲလှယ်ခြင်း' },
          { date: 'Saturday, September 18', dateMy: 'စက်တင်ဘာလ ၁၈ ရက်၊ စနေနေ့', title: 'Wedding ceremony & reception', detail: 'The main celebration at The Rosewood Estate.', titleMy: 'မင်္ဂလာပွဲနှင့် ဧည့်ခံပွဲ', detailMy: 'Rosewood Estate ၌ အဓိက ပွဲတော်' },
          { date: 'Sunday, September 19', dateMy: 'စက်တင်ဘာလ ၁၉ ရက်၊ တနင်္ဂနွေနေ့', title: 'Farewell brunch', detail: 'A slow morning together before everyone heads home.', titleMy: 'နှုတ်ဆက်နေ့လည်စာ', detailMy: 'အားလုံး အိမ်ပြန်မသွားမီ နံနက်စာ' },
        ],
        photoBoothNote:
          'On your live invitation, guests can scan a photo-booth QR code. This sample block is a placeholder and cannot be scanned.',
        photoBoothNoteMy:
          'တကယ့်ဖိတ်စာမှာ ဓာတ်ပုံခန်း QR ကုဒ်ကို စကင်ဖတ်နိုင်ပါတယ်။ ဒီနမူနာမှာတော့ နေရာပြထားတာသာဖြစ်ပြီး စကင်ဖတ်လို့ မရသေးပါ။',
        guestPhotosNote:
          'Try selecting photos to preview the guest gallery. Demo only: photos stay in this browser and are not uploaded or saved.',
        guestPhotosNoteMy:
          'ဓာတ်ပုံလေးတွေ ရွေးပြီး နမူနာပြခန်းကို စမ်းကြည့်နိုင်ပါတယ်။ ဒီဘရောက်ဇာမှာပဲ ပြထားတာဖြစ်ပြီး ဘယ်နေရာကိုမှ မတင်ပါ၊ မသိမ်းပါ။',
      },
    ] as DemoCouple[],
    // DRAFT — rewrite in your own natural Burmese.
    // These labels power the Burmese / English toggle on every demo.
    burmeseLabels: {
      invitation: 'ဖိတ်စာ',
      dressCode: 'ဝတ်စားဆင်ယင်မှု',
      mapLink: 'မြေပုံမှာ ကြည့်မယ်',
      attendance: 'တက်ရောက်နိုင်ပါသလား',
      storyPhoto: 'အချစ်ဇာတ်လမ်း ဓာတ်ပုံ {number}',
      rsvpNoteBasic: 'နမူနာဖောင်လေးပါ — အဖြေကို မပို့ပါ၊ မသိမ်းပါ။ Essential မှာ RSVP အဖြေတွေကို စာရင်းထဲ စုဆောင်းပေးခြင်း မပါဝင်ပါ။',
      giftQrVenmo: 'Venmo QR နမူနာ — စကင်ဖတ်မရပါ',
      giftQrZelle: 'Zelle QR နမူနာ — စကင်ဖတ်မရပါ',
      venue: 'မင်္ဂလာပွဲ ကျင်းပမည့်နေရာ',
      timeline: 'မင်္ဂလာပွဲ အစီအစဉ်',
      ourStory: 'တို့နှစ်ယောက်ရဲ့ အချစ်ဇာတ်လမ်း',
      rsvp: 'RSVP',
      countdown: 'မင်္ဂလာပွဲသို့ ကျန်သောအချိန်',
      days: 'ရက်',
      hours: 'နာရီ',
      minutes: 'မိနစ်',
      seconds: 'စက္ကန့်',
      entourage: 'သတို့သား၊ သတို့သမီး အရံများ',
      gifts: 'လက်ဆောင်များ',
      photoBooth: 'ဓာတ်ပုံခန်း',
      threeDays: 'သုံးရက်တာ ပွဲတော်များ',
      guestPhotos: 'ဧည့်သည်များ၏ ဓာတ်ပုံများ',
      tapToAddPhotos: 'ဓာတ်ပုံထည့်ရန် နှိပ်ပါ',
      giftQr: 'လက်ဆောင် QR ကုဒ် (နမူနာ)',
      photoBoothQr: 'ဓာတ်ပုံခန်း QR (နမူနာ)',
      couplePhoto: 'စုံတွဲဓာတ်ပုံ — အစစ်ဖြင့် အစားထိုးပါ',
      storyPhoto1: 'ဇာတ်လမ်း ဓာတ်ပုံ ၁',
      storyPhoto2: 'ဇာတ်လမ်း ဓာတ်ပုံ ၂',
      guestUploadAlt: 'ဧည့်သည် တင်ထားသော ဓာတ်ပုံ',
      rsvpHeading: 'RSVP',
      rsvpNote: 'နမူနာဖောင်လေးပါ — အဖြေကို မပို့ပါ၊ မသိမ်းပါ။ Signature နဲ့ Bespoke ရဲ့ တကယ့်ဖိတ်စာကို ချိတ်ဆက်ပြီးမှ အဖြေတွေကို စာရင်းထဲ စုဆောင်းပေးနိုင်ပါတယ်။',
      rsvpNamePlaceholder: 'အမည်',
      rsvpAccept: 'တက်ရောက်ပါမယ်',
      rsvpDecline: 'မတက်ရောက်နိုင်ပါ',
      rsvpSubmit: 'အကြောင်းပြန်မည်',
      rsvpThanks: 'ကျေးဇူးတင်ပါတယ်၊ {guest}! {couple} အတွက် သင့်အဖြေကို မှတ်ထားပါပြီ (နမူနာသာ)။',
      rsvpThanksNoName: 'ကျေးဇူးတင်ပါတယ်! {couple} အတွက် သင့်အဖြေကို မှတ်ထားပါပြီ (နမူနာသာ)။',
    },
    /** Labels used inside the demo invitations. */
    labels: {
      invitationPreview: 'Invitation preview — scroll to explore',
      dressCode: 'Dress code',
      mapLink: 'View on map',
      attendance: 'Will you attend?',
      storyPhoto: 'Story photo {number}',
      giftQrVenmo: 'Venmo QR placeholder — not scannable',
      giftQrZelle: 'Zelle QR placeholder — not scannable',
      countdownHeading: 'Counting down to the day',
      countdownUnits: ['Days', 'Hours', 'Minutes', 'Seconds'],
      coverLine: 'Together with their families',
      // DRAFT — rewrite in your own natural Burmese
      coverLineMyanmar: 'မိသားစုများနှင့်အတူ',
      toggleToBurmese: 'မြန်မာ — Read in Burmese',
      toggleToEnglish: 'English — Read in English',
      venue: 'Venue',
      timelineHeading: 'The day',
      ourStory: 'Our Story',
      gifts: 'Gifts',
      entourage: 'Entourage',
      photoBooth: 'Photo booth',
      threeDays: 'Three days of celebration',
      guestPhotos: 'Guest photos',
      tapToAddPhotos: 'Tap to add your photos',
      couplePhoto: 'Couple photo — replace with real photo',
      storyPhoto1: 'Story photo 1',
      storyPhoto2: 'Story photo 2',
      giftQr: 'Gift QR code (sample)',
      photoBoothQr: 'Photo-booth QR (sample)',
      guestUploadAlt: 'Guest upload',
    },
    /** The demo RSVP form inside each invitation. It sends nothing. */
    rsvp: {
      heading: 'RSVP',
      note: 'Demo form — no replies are sent or saved. Signature and Bespoke include RSVP replies collected in a sheet once the live invitation is connected.',
      noteBasic: 'Demo form — no replies are sent or saved. Essential includes a simple RSVP form; replies collected in a sheet are not included.',
      namePlaceholder: 'Your name',
      options: ['Joyfully accepts', 'Regretfully declines'],
      submit: 'Send RSVP',
      /** {guest} is the name typed in, {couple} is the couple's names. */
      thanksTemplate:
        'Thank you, {guest}! Your reply for {couple} has been noted (demo only).',
      /** Used when the guest leaves the name blank. */
      thanksNoNameTemplate:
        'Thank you! Your reply for {couple} has been noted (demo only).',
    },
  },

  faq: {
    heading: 'A few things you might be wondering',
    subheading: 'The things couples ask us most.',
    items: [
      {
        question: 'What should we prepare before we start?',
        answer: 'Bring your names, wedding date and time, venue address, dress code, and a favorite photo. For Signature and Bespoke, send your story, entourage names, and gift details too. We’ll help organize everything during the build.',
      },
      {
        question: 'Can our invitation be in Burmese and English?',
        answer: 'Yes. Every tier, including Essential, includes Burmese and English versions. Send your preferred wording in either language, or both, and review names, spelling, and translations with us before your invitation goes live.',
      },
      {
        question: 'What exactly do I get?',
        answer:
          'A beautiful digital invitation at your own link — your names, date, photos, venue, timeline, dress code, and an RSVP form your guests can use on their phone. Signature adds your story, entourage, and gift section. Bespoke is designed from scratch around you, with extra events and a guest photo gallery.',
      },
      {
        question: 'How does ordering work?',
        answer:
          'Message us on Facebook and tell us your date and which tier you want. We hold your spot with a 50% deposit. Then send your details — names, date, venue, photos, and story — and we build your invitation. You review it, we make your changes, and then you share the link.',
      },
      {
        question: 'How do I pay?',
        answer:
          'In US dollars only. Couples in the USA can pay by Zelle or Venmo. Couples in other countries can pay by Wise in USD, or by Zelle or Venmo if you have a US account. 50% to start, and the other 50% before we send your live link.',
      },
      {
        question: 'How long does it take?',
        answer:
          'Essential is ready in 3–5 days, Signature in 7–10 days, and Bespoke in 2–3 weeks. Need it faster? Ask us about rush delivery when you book.',
      },
      {
        question: 'Can I ask for changes?',
        answer:
          'Yes. Each tier includes revision rounds — 1 for Essential, 2 for Signature, 3 for Bespoke. A revision round is one set of design changes, like a new photo, a different layout, or a color change. Changes to the words — names, times, spellings — are always free until the day.',
      },
      {
        question: 'How long does my invitation stay live?',
        answer:
          'Essential stays live for 6 months, Signature and Bespoke for 12 months. After that you can extend it for a small yearly fee, and we keep a copy for you either way.',
      },
    ] as FaqItem[],
  },

  contact: {
    heading: 'Let’s make something worth sharing',
    // DRAFT — rewrite in your own natural Burmese
    headingMyanmar: 'ဆက်သွယ်လိုက်ပါ',
    text: 'Tell us your date and which tier you love. We reply on Facebook Messenger, usually within a day — and the first 10 couples get founding prices.',
    buttonLabel: 'Message us on Facebook',
    note: 'No account or app needed for your guests — only for you to reach us.',
    /** TODO: replace this with your real Facebook Page address, e.g. https://m.me/clickthevow */
    messengerUrl: 'https://m.me/REPLACE-WITH-YOUR-PAGE',
  },

  footer: {
    line: 'Click the Vow — digital wedding invitations, made with love for Burmese couples in the USA and around the world.',
    note: 'Prices in US dollars. One payment, no subscription.',
  },
}
