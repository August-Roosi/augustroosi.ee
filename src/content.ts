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
  portfolio: 'https://portfoolio.augustroosi.ee',
}

export type Lang = 'et' | 'en'

type Item = { title: string }
type Project = {
  name: string
  kind: string
  note: string
  year: string
  status: 'done' | 'active'
  statusText?: string
  features?: string[]
  url?: string
}

type Copy = {
  nav: { services: string; work: string; contact: string }
  heroTitle: [string, string]
  heroText: string
  cta: string
  scroll: string
  servicesLabel: string
  services: Item[]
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
    heroTitle: ['Teie firma', 'mini IT tiim.'],
    heroText:
      'Teie isiklik minIT tiim',
    cta: 'Räägime',
    scroll: 'Keri',
    servicesLabel: 'Teenused',
    services: [
      { title: 'Veebilehed' },
      { title: 'Rakendused' },
      { title: 'Digitaalsed töövood' },
      { title: 'Tehisintellekt' },
      { title: 'Andmete integratsioon' },
    ],
    workLabel: 'Tööd',
    work: [
      {
        name: 'Õtekse',
        kind: 'Veebileht',
        note: 'Folk- ja pärimusmuusika ansambel',
        year: '2026',
        status: 'done',
        url: 'https://õtekse.ee',
      },
      {
        name: 'Shaté',
        kind: 'Uus veebileht',
        note: 'Tantsukool',
        year: '2027',
        status: 'active',
        statusText: 'Avamine 1. märts',
        features: [
          'E-poe lahendus',
          'Otsingulahendus',
          'Töövoo lihtsustamine',
          'Veebilehe haldamise rakendus',
        ],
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
    heroTitle: ["Your company's", 'mini IT team.'],
    heroText:
      'Your personal mini IT team',
    cta: "Let's talk",
    scroll: 'Scroll',
    servicesLabel: 'Services',
    services: [
      { title: 'Websites' },
      { title: 'Applications' },
      { title: 'Digital workflows' },
      { title: 'AI integration' },
      { title: 'Data integration' },
    ],
    workLabel: 'Work',
    work: [
      {
        name: 'Õtekse',
        kind: 'Website',
        note: 'Estonian folk music ensemble',
        year: '2026',
        status: 'done',
        url: 'https://õtekse.ee',
      },
      {
        name: 'Shaté',
        kind: 'New website',
        note: 'Dance school',
        year: '2027',
        status: 'active',
        statusText: 'Launching 1 March',
        features: [
          'Online shop',
          'Site search',
          'Simplified workflows',
          'Website management app',
        ],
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
