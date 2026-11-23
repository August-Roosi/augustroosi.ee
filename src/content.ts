// All site copy and company facts live here.

export const company = {
  name: 'AugustRoosi OÜ',
  regCode: '17648432',
  founded: 2026,
  // TODO: replace with the company address once it exists.
  email: 'augustroosi@gmail.com',
  // TODO: add the phone number, e.g. '+372 5555 5555'. Hidden while empty.
  phone: '',
  location: 'Karlova, Tartu',
  coords: '58.371° N  26.740° E',
  portfolio: 'https://portfoolio.augustroosi.ee',
}

export type Lang = 'et' | 'en'

type Item = { title: string; text: string }
type Project = {
  name: string
  kind: string
  note: string
  year: string
  status: 'done' | 'active'
  url?: string
}

type Copy = {
  nav: { services: string; work: string; contact: string }
  meta: [string, string, string, string]
  heroTitle: [string, string]
  heroText: string
  cta: string
  scroll: string
  statement: [string, string]
  servicesLabel: string
  services: Item[]
  processLabel: string
  process: Item[]
  workLabel: string
  work: Project[]
  statusDone: string
  statusActive: string
  visit: string
  founderLabel: string
  founderText: string
  contactLabel: string
  contactTitle: [string, string]
  emailLabel: string
  phoneLabel: string
  locationLabel: string
  regLabel: string
  rights: string
}

export const copy: Record<Lang, Copy> = {
  et: {
    nav: { services: 'Teenused', work: 'Tööd', contact: 'Kontakt' },
    meta: ['AugustRoosi OÜ', 'Digilahendused', 'Karlova, Tartu', 'Alates 2026'],
    heroTitle: ['Lahendus,', 'mitte mall.'],
    heroText:
      'Ehitame veebilehti, rakendusi ja süsteeme täpselt selle järgi, mida teie töö vajab.',
    cta: 'Räägime',
    scroll: 'Keri',
    statement: ['Iga ettevõte töötab isemoodi.', 'Nii peaks ka tema tarkvara.'],
    servicesLabel: 'Teenused',
    services: [
      { title: 'Veebilehed', text: 'Kiired, selged ja teie enda hallata.' },
      { title: 'Rakendused', text: 'Veebi- ja mobiilirakendused konkreetse töö jaoks.' },
      { title: 'Digitaalsed töövood', text: 'Korduv käsitöö muutub automaatseks.' },
      { title: 'Tehisintellekt', text: 'AI sinna, kus see päriselt aega säästab.' },
      { title: 'Andmete integratsioon', text: 'Süsteemid, mis räägivad omavahel.' },
    ],
    processLabel: 'Kuidas',
    process: [
      { title: 'Kuulame', text: 'Selgitame välja, mida on päriselt vaja.' },
      { title: 'Kavandame', text: 'Lihtsaim lahendus, mis töötab.' },
      { title: 'Ehitame', text: 'Valmib osade kaupa, teie silme all.' },
      { title: 'Hoiame', text: 'Jääme toeks ka pärast valmimist.' },
    ],
    workLabel: 'Tööd',
    work: [
      {
        name: 'Shaté',
        kind: 'Uus veebileht',
        note: 'Tantsukool',
        year: '2027',
        status: 'active',
      },
      {
        name: 'Õtekse',
        kind: 'Veebileht',
        note: 'Folk- ja pärimusmuusika ansambel',
        year: '2026',
        status: 'done',
        url: 'https://õtekse.ee',
      },
    ],
    statusDone: 'Valmis',
    statusActive: 'Töös',
    visit: 'Vaata',
    founderLabel: 'Asutaja',
    founderText: 'August Roosi tööd ja taust',
    contactLabel: 'Kontakt',
    contactTitle: ['Räägime', 'teie ideest.'],
    emailLabel: 'E-post',
    phoneLabel: 'Telefon',
    locationLabel: 'Asukoht',
    regLabel: 'Registrikood',
    rights: 'Kõik õigused kaitstud.',
  },
  en: {
    nav: { services: 'Services', work: 'Work', contact: 'Contact' },
    meta: ['AugustRoosi OÜ', 'Digital solutions', 'Karlova, Tartu', 'Since 2026'],
    heroTitle: ['Solutions,', 'not templates.'],
    heroText:
      'We build websites, applications and systems around exactly what your work needs.',
    cta: "Let's talk",
    scroll: 'Scroll',
    statement: ['Every business works differently.', 'Its software should too.'],
    servicesLabel: 'Services',
    services: [
      { title: 'Websites', text: 'Fast, clear and yours to manage.' },
      { title: 'Applications', text: 'Web and mobile apps built for a specific job.' },
      { title: 'Digital workflows', text: 'Repetitive manual work, automated.' },
      { title: 'AI integration', text: 'AI where it actually saves time.' },
      { title: 'Data integration', text: 'Systems that talk to each other.' },
    ],
    processLabel: 'How',
    process: [
      { title: 'Listen', text: 'We find out what you actually need.' },
      { title: 'Plan', text: 'The simplest solution that works.' },
      { title: 'Build', text: 'Delivered in parts, in plain sight.' },
      { title: 'Support', text: 'We stay on after launch.' },
    ],
    workLabel: 'Work',
    work: [
      {
        name: 'Shaté',
        kind: 'New website',
        note: 'Dance school',
        year: '2027',
        status: 'active',
      },
      {
        name: 'Õtekse',
        kind: 'Website',
        note: 'Estonian folk music ensemble',
        year: '2026',
        status: 'done',
        url: 'https://õtekse.ee',
      },
    ],
    statusDone: 'Live',
    statusActive: 'In progress',
    visit: 'Visit',
    founderLabel: 'Founder',
    founderText: "August Roosi's work and background",
    contactLabel: 'Contact',
    contactTitle: ["Let's talk", 'about your idea.'],
    emailLabel: 'Email',
    phoneLabel: 'Phone',
    locationLabel: 'Location',
    regLabel: 'Registry code',
    rights: 'All rights reserved.',
  },
}
