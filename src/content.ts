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
  /** ISO date used by the live countdown timer, e.g. "2027-06-12T16:00:00" */
  dateISO: string;
  venue: string;
  city: string;
  theme: string;
  themeNote: string;
  dressCode: string;
  timeline: TimelineEvent[];
  story: { year: string; title: string; text: string; titleMy?: string; textMy?: string }[];
  entourage: { role: string; names: string; roleMy?: string }[];
  registryNote: string;
  /** DRAFT Burmese — rewrite in your own natural Burmese */
  registryNoteMy?: string;
  events?: { date: string; title: string; detail: string; titleMy?: string; detailMy?: string }[];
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
    // DRAFT — rewrite in your own natural Burmese
    taglineMyanmar: 'သင့်မင်္ဂလာပွဲကို လင့်ခ်တစ်ခုတည်းနဲ့ ဖိတ်လိုက်ပါ',
  },

  nav: {
    links: [
      { label: 'How it works', href: '#how-it-works' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'See demos', href: '#demos' },
      { label: 'FAQ', href: '#faq' },
      { label: 'Contact', href: '#contact' },
    ],
    cta: 'Book yours',
  },

  hero: {
    eyebrow: 'Digital wedding invitations for Burmese couples in the USA',
    heading: 'Your wedding, in one beautiful link',
    subheading:
      'Skip the paper. Invite your guests with a digital invitation — RSVP, venue, timeline, and your story, all in one place your guests can open on their phone.',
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
    heading: 'Simple pricing, one payment',
    subheading:
      'One payment, no subscription. Founding prices for our first 10 couples — after that, regular prices apply.',
    // DRAFT — rewrite in your own natural Burmese
    headingMyanmar: 'စျေးနှုန်းများ',
    foundingNote: 'Founding offer — first 10 couples only',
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
          'One-page invitation in a ready-made theme',
          'Your names, date, photo, and countdown',
          'Venue, map link, and dress code',
          'Day timeline',
          'Simple RSVP form',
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
          'Our Story section with your photos',
          'Gift and registry section with QR codes',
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
          'Multiple events — engagement, ceremony, reception',
          'Photo-booth QR for your guests',
          'Guest photo upload gallery',
          'Priority delivery',
        ],
      },
    ] as Tier[],
  },

  demos: {
    heading: 'Try the demos — tap through like a guest',
    subheading:
      'Three sample invitations, one per tier. These are fictional couples, so you can see exactly what your guests will see.',
    couples: [
      {
        tierId: 'essential',
        names: 'Thiri & Aung',
        dateLabel: 'Saturday, June 12, 2027',
        dateISO: '2027-06-12T16:00:00',
        venue: 'The Garden House',
        city: 'San Jose, California',
        theme: 'Classic Ivory',
        themeNote: 'Clean, bright, and timeless.',
        dressCode: 'Garden formal — soft colors, no white please.',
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
        dateISO: '2027-07-24T16:00:00',
        venue: 'The Grand Hall',
        city: 'Los Angeles, California',
        theme: 'Burmese Gold',
        themeNote: 'Warm gold, deep and elegant — made for Burmese weddings.',
        dressCode: 'Formal — gold and jewel tones welcome, no white please.',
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
        dateISO: '2027-09-18T16:00:00',
        venue: 'The Rosewood Estate',
        city: 'Seattle, Washington',
        theme: 'Custom — made for Su & Kyaw',
        themeNote: 'A one-of-a-kind design, drawn around their story.',
        dressCode: 'Black tie optional — come as your most elegant self.',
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
          { date: 'Friday, September 17', title: 'Engagement ceremony', detail: 'A small family blessing and ring exchange at home.', titleMy: 'စေ့စပ်ပွဲ', detailMy: 'အိမ်၌ မိသားစု ဆုတောင်းခြင်းနှင့် လက်စွပ်လဲလှယ်ခြင်း' },
          { date: 'Saturday, September 18', title: 'Wedding ceremony & reception', detail: 'The main celebration at The Rosewood Estate.', titleMy: 'မင်္ဂလာပွဲနှင့် ဧည့်ခံပွဲ', detailMy: 'Rosewood Estate ၌ အဓိက ပွဲတော်' },
          { date: 'Sunday, September 19', title: 'Farewell brunch', detail: 'A slow morning together before everyone heads home.', titleMy: 'နှုတ်ဆက်နေ့လည်စာ', detailMy: 'အားလုံး အိမ်ပြန်မသွားမီ နံနက်စာ' },
        ],
        photoBoothNote:
          'Stop by the photo booth and scan the QR code — your photos go straight into our gallery.',
        photoBoothNoteMy:
          'ဓာတ်ပုံခန်းမှာ QR ကုဒ်ကို စကင်ဖတ်ပါ — သင့်ဓာတ်ပုံများသည် ကျွန်ုပ်တို့ ပြခန်းထဲသို့ တိုက်ရိုက် ရောက်ပါမည်။',
        guestPhotosNote:
          'Guests can upload their photos from the day right here. Only the couple sees them first.',
        guestPhotosNoteMy:
          'ဧည့်သည်များ ပွဲနေ့က ဓာတ်ပုံများကို ဤနေရာတွင် တင်နိုင်ပါတယ်။ စုံတွဲကသာ အရင် မြင်ရပါမည်။',
      },
    ] as DemoCouple[],
    // DRAFT — rewrite in your own natural Burmese.
    // These labels power the Burmese / English toggle on every demo.
    burmeseLabels: {
      invitation: 'ဖိတ်စာ',
      venue: 'နေရာ',
      timeline: 'အချိန်ဇယား',
      ourStory: 'ကျွန်ုပ်တို့ဇာတ်လမ်း',
      rsvp: 'RSVP',
      countdown: 'မင်္ဂလာပွဲသို့ ကျန်သောအချိန်',
      days: 'ရက်',
      hours: 'နာရီ',
      minutes: 'မိနစ်',
      seconds: 'စက္ကန့်',
      entourage: 'လိုက်ပါအဖွဲ့',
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
      rsvpNote: 'နမူနာဖောင်သာ — ဘာမှ မပို့ပါ။ အစစ်တွင် အဖြေများသည် စုံတွဲ၏ စာရင်းသို့ ရောက်ပါသည်။',
      rsvpNamePlaceholder: 'သင့်နာမည်',
      rsvpAccept: 'ဝမ်းမြောက်စွာ တက်ရောက်ပါမည်',
      rsvpDecline: 'စိတ်မကောင်းစွာ မတက်ရောက်နိုင်ပါ',
      rsvpSubmit: 'RSVP ပို့မည်',
      rsvpThanks: 'ကျေးဇူးတင်ပါတယ်၊ {guest}! {couple} အတွက် သင့်အဖြေကို မှတ်ထားပါပြီ (နမူနာသာ)။',
      rsvpThanksNoName: 'ကျေးဇူးတင်ပါတယ်! {couple} အတွက် သင့်အဖြေကို မှတ်ထားပါပြီ (နမူနာသာ)။',
    },
    /** Labels used inside the demo invitations. */
    labels: {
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
      note: "Demo form — it sends nothing. On a real invitation, replies go to the couple's sheet.",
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
    heading: 'Questions? Good.',
    subheading: 'The things couples ask us most.',
    items: [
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
    heading: 'Ready when you are',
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
