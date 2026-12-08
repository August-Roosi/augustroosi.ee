// Site copy and company facts. Project imagery lives in public/work/.
export const company = {
  name: 'AugustRoosi OÜ',
  regCode: '17648432',
  email: 'august@augustroosi.ee',
  portfolio: import.meta.env.MODE === 'prelive'
    ? 'https://pisuhand.tail92e670.ts.net:10000'
    : 'https://portfoolio.augustroosi.ee',
}

export type Lang = 'et' | 'en'
export type ProjectId = 'otekse' | 'vihku'
export type Project = {
  id: ProjectId
  name: string
  description: string
  url: string
  images: { src: string; caption: string; width: number; height: number; board?: 'light' | 'dark' }[]
}

type Person = {
  name: string
  role: string
  description?: string
  education: string
  portfolio?: string
  portfolioLabel?: string
  posters?: { src: string; alt: string; width: number; height: number }[]
}

type Copy = {
  nav: { work: string; about: string; team: string; contact: string }
  selectedWork: string
  projectAction: string
  viewProject: string
  close: string
  visitSite: string
  galleryNote: string
  fullSize: string
  projects: Project[]
  aboutText: string
  servicesLabel: string
  services: string[]
  team: Person[]
  portfolio: string
  contactTitle: string
  regLabel: string
  skipLink: string
}

export const copy: Record<Lang, Copy> = {
  et: {
    nav: { work: 'Tööd', about: 'Meist', team: 'Tiim', contact: 'Kontakt' },
    selectedWork: 'Valitud tööd',
    projectAction: 'Vaata lähemalt',
    viewProject: 'Vaata projekti',
    close: 'Sulge',
    visitSite: 'Ava veebileht',
    galleryNote: 'Valik projekti materjale. Piltidel olevad hinnad on osa kujundusnäidistest.',
    fullSize: 'Täissuurus',
    projects: [
      {
        id: 'otekse',
        name: 'Õtekse',
        description: 'Veebileht folk- ja pärimusmuusika ansamblile. Ühes kohas muusika, kontserdid ja ansambli lugu.',
        url: 'https://õtekse.ee/et',
        images: [
          { src: '/work/originals/otekse-website.png', caption: 'Valmis veebileht', width: 3200, height: 2000 },
          { src: '/work/originals/otekse-studies.png', caption: 'Visuaalsed suunad ja veebilehe kavandid', width: 1152, height: 778, board: 'light' },
          { src: '/work/originals/design-process.png', caption: 'Tööprotsess: mõtted, struktuur ja kavandid', width: 977, height: 813, board: 'dark' },
        ],
      },
      {
        id: 'vihku',
        name: 'Vihku',
        description: 'Tasuta vihikud gümnasistidele. Praktiline ese, kasulik info ja selge visuaalne keel paberil ja veebis.',
        url: 'https://www.vihku.ee',
        images: [
          { src: '/work/originals/vihku-front.png', caption: 'Esikaas', width: 1868, height: 1018 },
          { src: '/work/originals/vihku-back.png', caption: 'Tagakaas', width: 1866, height: 1020 },
          { src: '/work/originals/vihku-inside-cover.png', caption: 'Tagakaane sisekülg', width: 1866, height: 1021 },
          { src: '/work/originals/vihku-page.png', caption: 'Tavaleht', width: 1861, height: 1004 },
          { src: '/work/originals/vihku-insert.png', caption: 'Vaheleht', width: 1864, height: 1015 },
          { src: '/work/originals/vihku-formulas.png', caption: 'Valemileht', width: 1860, height: 1012 },
        ],
      },
    ],
    aboutText: 'Me oleme väike disaini- ja arendustiim Tartus. Mõtleme kaasa, kujundame ja ehitame lahendusi, mis teevad igapäevase töö lihtsamaks.',
    servicesLabel: 'Teenused',
    services: ['Veebilehed', 'Rakendused', 'Töövood', 'AI ja andmed'],
    team: [
      {
        name: 'August Roosi',
        role: 'Arendus ja tehnoloogia',
        description: 'Kolm aastat erilahenduste võimaldamist väikeettevõtjatele ning 1,5 aastat kogemust riigi kriitiliste süsteemide arenduses.',
        education: 'Informaatika BA\nAndmeteadus ja tehisintellekt MSc (omandamisel)\nTartu Ülikool',
        portfolio: company.portfolio,
      },
      {
        name: 'Arabella Roosi',
        role: 'Kasutajakogemuse disainer ja kujundaja',
        education: 'Sisearhitektuuri õpingud · Eesti Kunstiakadeemia',
        portfolio: 'https://fashionfestival.ee/et/disainerid/disainer/arabella-roosi',
        portfolioLabel: 'Disainer Fashion Festivalil',
        posters: [
          { src: '/team/arabella/pealtnaha-juhuslikud-kohtumised.png', alt: 'Arabella Roosi kujundatud näituseplakat: Aet Ollisaar, Pealtnäha juhuslikud kohtumised', width: 1920, height: 1005 },
          { src: '/team/arabella/koik-on-kuskil-alles.png', alt: 'Arabella Roosi kujundatud näituseplakat: Kõik on kuskil alles', width: 1600, height: 2000 },
        ],
      },
    ],
    portfolio: 'Portfoolio',
    contactTitle: 'Võta ühendust',
    regLabel: 'Registrikood',
    skipLink: 'Liigu sisu juurde',
  },
  en: {
    nav: { work: 'Work', about: 'About', team: 'Team', contact: 'Contact' },
    selectedWork: 'Selected work',
    projectAction: 'Take a closer look',
    viewProject: 'View project',
    close: 'Close',
    visitSite: 'Visit website',
    galleryNote: 'Selected project materials. Prices shown in the images belong to the design examples.',
    fullSize: 'Full size',
    projects: [
      {
        id: 'otekse',
        name: 'Õtekse',
        description: 'A website for an Estonian folk music ensemble. Music, concerts and the band’s story in one place.',
        url: 'https://õtekse.ee/et',
        images: [
          { src: '/work/originals/otekse-website.png', caption: 'The finished website', width: 3200, height: 2000 },
          { src: '/work/originals/otekse-studies.png', caption: 'Visual directions and website studies', width: 1152, height: 778, board: 'light' },
          { src: '/work/originals/design-process.png', caption: 'The process: ideas, structure and studies', width: 977, height: 813, board: 'dark' },
        ],
      },
      {
        id: 'vihku',
        name: 'Vihku',
        description: 'Free notebooks for secondary school students. A practical object, useful information and a clear visual language in print and online.',
        url: 'https://www.vihku.ee',
        images: [
          { src: '/work/originals/vihku-front.png', caption: 'Front cover', width: 1868, height: 1018 },
          { src: '/work/originals/vihku-back.png', caption: 'Back cover', width: 1866, height: 1020 },
          { src: '/work/originals/vihku-inside-cover.png', caption: 'Inside back cover', width: 1866, height: 1021 },
          { src: '/work/originals/vihku-page.png', caption: 'Notebook page', width: 1861, height: 1004 },
          { src: '/work/originals/vihku-insert.png', caption: 'Insert', width: 1864, height: 1015 },
          { src: '/work/originals/vihku-formulas.png', caption: 'Formula sheet', width: 1860, height: 1012 },
        ],
      },
    ],
    aboutText: 'We are a small design and development team in Tartu, Estonia. We think with you, design and build things that make everyday work easier.',
    servicesLabel: 'Services',
    services: ['Websites', 'Applications', 'Workflows', 'AI and data'],
    team: [
      {
        name: 'August Roosi',
        role: 'Development and technology',
        description: 'Three years providing custom solutions for small businesses and 1.5 years of experience developing critical state systems.',
        education: 'BSc Computer Science\nMSc Data Science and AI (in progress)\nUniversity of Tartu',
        portfolio: company.portfolio,
      },
      {
        name: 'Arabella Roosi',
        role: 'UX and graphic designer',
        education: 'Interior architecture studies · Estonian Academy of Arts',
        portfolio: 'https://fashionfestival.ee/et/disainerid/disainer/arabella-roosi',
        portfolioLabel: 'Designer at Fashion Festival',
        posters: [
          { src: '/team/arabella/pealtnaha-juhuslikud-kohtumised.png', alt: 'Exhibition poster by Arabella Roosi: Aet Ollisaar, Pealtnäha juhuslikud kohtumised', width: 1920, height: 1005 },
          { src: '/team/arabella/koik-on-kuskil-alles.png', alt: 'Exhibition poster by Arabella Roosi: Kõik on kuskil alles', width: 1600, height: 2000 },
        ],
      },
    ],
    portfolio: 'Portfolio',
    contactTitle: 'Get in touch',
    regLabel: 'Registry code',
    skipLink: 'Skip to content',
  },
}
