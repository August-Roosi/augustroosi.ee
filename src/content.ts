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
type Fact = { label: string; value: string; note?: string; logo?: 'ut' | 'eka' }
type Person = { name: string; role: string; facts: Fact[]; portfolio?: boolean }
type Project = {
  name: string
  kind: string
  note: string
  year: string
  status: 'done' | 'active'
  statusText?: string
  features?: string[]
  url?: string
  /** Base path of a looping background clip in public/, without extension (.mp4/.webm/-poster.jpg). */
  video?: string
}

type Copy = {
  nav: { services: string; work: string; team: string; contact: string }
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
  teamLabel: string
  team: Person[]
  portfolioLink: string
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
    nav: { services: 'Teenused', work: 'Tööd', team: 'Tiim', contact: 'Kontakt' },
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
        video: '/work/otekse',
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
    teamLabel: 'Tiim',
    team: [
      {
        name: 'August Roosi',
        role: 'Asutaja, tarkvaraarendaja',
        facts: [
          { label: 'Magister', value: 'Andmeteadus ja tehisintellekt, Tartu Ülikool', note: '2025–2027', logo: 'ut' },
          { label: 'Bakalaureus', value: 'Informaatika, Tartu Ülikool', note: '2022–2025', logo: 'ut' },
          { label: 'Kogemus', value: 'Arendajana: veebipõhised lahendused nii väikeettevõtetele kui ka riigi kriitilisele taristule', note: '3 aastat' },
        ],
        portfolio: true,
      },
      {
        name: 'Arabella Roosi',
        role: 'Kasutajakogemuse disainer ja kujundaja',
        facts: [
          { label: 'Õpingud', value: 'Sisearhitektuur, Eesti Kunstiakadeemia', logo: 'eka' },
        ],
      },
    ],
    portfolioLink: 'Portfoolio',
    contactLabel: 'Kontakt',
    contactTitle: ['Räägime', 'teie ideest.'],
    emailLabel: 'E-post',
    phoneLabel: 'Telefon',
    locationLabel: 'Asukoht',
    regLabel: 'Registrikood',
    rights: 'Kõik õigused kaitstud.',
  },
  en: {
    nav: { services: 'Services', work: 'Work', team: 'Team', contact: 'Contact' },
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
        video: '/work/otekse',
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
    teamLabel: 'Team',
    team: [
      {
        name: 'August Roosi',
        role: 'Founder, software developer',
        facts: [
          { label: 'MSc', value: 'Data Science and AI, University of Tartu', note: '2025–2027', logo: 'ut' },
          { label: 'BSc', value: 'Computer Science, University of Tartu', note: '2022–2025', logo: 'ut' },
          { label: 'Experience', value: 'As a developer: web-based solutions for small businesses and critical state infrastructure alike', note: '3 years' },
        ],
        portfolio: true,
      },
      {
        name: 'Arabella Roosi',
        role: 'UX designer and graphic designer',
        facts: [
          { label: 'Studies', value: 'Interior architecture, Estonian Academy of Arts', logo: 'eka' },
        ],
      },
    ],
    portfolioLink: 'Portfolio',
    contactLabel: 'Contact',
    contactTitle: ["Let's talk", 'about your idea.'],
    emailLabel: 'Email',
    phoneLabel: 'Phone',
    locationLabel: 'Location',
    regLabel: 'Registry code',
    rights: 'All rights reserved.',
  },
}
