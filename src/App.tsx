import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { company, copy, type Lang } from './content'
import { Reveal } from './components/Reveal'

const LANG_KEY = 'ar-lang'

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem(LANG_KEY)
    if (saved === 'et' || saved === 'en') return saved
  } catch {
    /* storage unavailable */
  }
  return 'et'
}

const enter = (reduce: boolean | null, delay: number) => ({
  initial: reduce ? false : { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1.1, delay, ease: [0.16, 1, 0.3, 1] as const },
})

const pad = (n: number) => String(n + 1).padStart(2, '0')

export default function App() {
  const [lang, setLang] = useState<Lang>(initialLang)
  const t = copy[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      localStorage.setItem(LANG_KEY, lang)
    } catch {
      /* storage unavailable */
    }
  }, [lang])

  return (
    <>
      <Header lang={lang} setLang={setLang} t={t} />
      <main>
        <Hero t={t} />
        <Statement t={t} />
        <Services t={t} />
        <Process t={t} />
        <Work t={t} />
        <Founder t={t} />
      </main>
      <Contact t={t} />
    </>
  )
}

type T = (typeof copy)[Lang]

function Header({ lang, setLang, t }: { lang: Lang; setLang: (l: Lang) => void; t: T }) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 text-white mix-blend-difference">
      <div className="shell flex h-16 items-center justify-between gap-6 sm:h-20">
        <a href="#top" className="flex items-center gap-2.5 text-[15px] font-medium tracking-tight">
          <span aria-hidden className="block size-2 bg-current" />
          AugustRoosi
        </a>
        <nav className="flex items-center gap-5 sm:gap-10">
          <div className="label hidden gap-8 md:flex">
            <a href="#teenused" className="opacity-70 transition-opacity hover:opacity-100">{t.nav.services}</a>
            <a href="#tood" className="opacity-70 transition-opacity hover:opacity-100">{t.nav.work}</a>
            <a href="#kontakt" className="opacity-70 transition-opacity hover:opacity-100">{t.nav.contact}</a>
          </div>
          <div className="label flex items-center gap-1" role="group" aria-label="Keel / Language">
            {(['et', 'en'] as const).map((l, i) => (
              <span key={l} className="flex items-center gap-1">
                {i > 0 && <span className="opacity-30">/</span>}
                <button
                  type="button"
                  onClick={() => setLang(l)}
                  aria-pressed={lang === l}
                  className={`cursor-pointer px-0.5 transition-opacity ${lang === l ? 'opacity-100' : 'opacity-40 hover:opacity-80'}`}
                >
                  {l.toUpperCase()}
                </button>
              </span>
            ))}
          </div>
        </nav>
      </div>
    </header>
  )
}

function Hero({ t }: { t: T }) {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const titleY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '38%'])
  const metaY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '-120%'])
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0])

  return (
    <section ref={ref} id="top" className="relative flex min-h-svh flex-col overflow-hidden">
      <div aria-hidden className="gridlines pointer-events-none absolute inset-0 text-ink" />

      <motion.div style={{ y: metaY, opacity: fade }} className="shell relative pt-28 sm:pt-36">
        <dl className="grid grid-cols-2 gap-y-3 border-t border-ink/15 pt-4 text-muted md:grid-cols-4">
          {t.meta.map((m, i) => (
            <div key={i} className="label flex gap-3">
              <dt className="text-faint">{pad(i)}</dt>
              <dd>{m}</dd>
            </div>
          ))}
        </dl>
      </motion.div>

      <div className="shell relative mt-auto pb-10 sm:pb-14">
        <motion.h1
          style={{ y: titleY }}
          className="display text-[clamp(3.6rem,15.5vw,15rem)]"
        >
          {t.heroTitle.map((line, i) => (
            <span key={i} className="block overflow-hidden pb-[0.06em]">
              <motion.span
                className="block"
                initial={reduce ? false : { y: '105%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 1.3, delay: 0.15 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              >
                {i === 1 ? (
                  <>
                    {line.slice(0, -1)}
                    <span className="text-signal">{line.slice(-1)}</span>
                  </>
                ) : (
                  line
                )}
              </motion.span>
            </span>
          ))}
        </motion.h1>

        <motion.div
          style={{ opacity: fade }}
          className="mt-10 grid gap-8 border-t border-ink/15 pt-6 md:grid-cols-12 md:items-end"
        >
          <motion.div {...enter(reduce, 0.55)} className="md:col-span-5 md:col-start-1">
            <p className="max-w-md text-lg leading-snug tracking-tight text-ink sm:text-xl">{t.heroText}</p>
          </motion.div>
          <motion.div {...enter(reduce, 0.65)} className="flex items-center justify-between gap-6 md:col-span-4 md:col-start-9">
            <span className="label text-faint">↓ {t.scroll}</span>
            <a
              href="#kontakt"
              className="group inline-flex items-center gap-3 bg-ink py-3.5 pl-5 pr-4 text-[15px] font-medium tracking-tight text-paper transition-colors hover:bg-signal"
            >
              {t.cta}
              <Arrow className="transition-transform duration-500 ease-out-expo group-hover:translate-x-1" />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

function Statement({ t }: { t: T }) {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const a = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['5%', '-5%'])
  const b = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-4%', '5%'])

  return (
    <section ref={ref} className="overflow-hidden py-[clamp(8rem,22vw,20rem)]">
      <div className="shell">
        <p className="display text-[clamp(2.6rem,6vw,7rem)] tracking-[-0.05em]">
          <motion.span style={{ x: a }} className="block text-muted md:whitespace-nowrap">
            {t.statement[0]}
          </motion.span>
          <motion.span style={{ x: b }} className="mt-2 block md:mt-0 md:whitespace-nowrap md:pl-[8.33%]">
            {t.statement[1]}
          </motion.span>
        </p>
      </div>
    </section>
  )
}

function SectionHead({ index, label, id }: { index: string; label: string; id?: string }) {
  return (
    <div id={id} className="label flex scroll-mt-24 items-center justify-between border-t border-current/15 pt-4">
      <span>
        <span className="opacity-40">({index})</span>&nbsp;&nbsp;{label}
      </span>
      <span aria-hidden className="block size-1.5 bg-signal" />
    </div>
  )
}

function Services({ t }: { t: T }) {
  return (
    <section className="shell pb-[clamp(6rem,14vw,14rem)]">
      <SectionHead id="teenused" index="A" label={t.servicesLabel} />
      <ul className="mt-6 sm:mt-10">
        {t.services.map((s, i) => (
          <Reveal as="li" key={s.title} delay={i * 0.04}>
            <div className="group grid grid-cols-12 items-baseline gap-x-4 border-b border-ink/12 py-6 sm:py-9">
              <span className="label col-span-2 text-faint sm:col-span-1">{pad(i)}</span>
              <h3 className="col-span-10 text-[clamp(1.9rem,5.2vw,5rem)] font-medium leading-[0.95] tracking-[-0.045em] transition-transform duration-700 ease-out-expo group-hover:translate-x-3 sm:col-span-6">
                {s.title}
              </h3>
              <p className="col-span-10 col-start-3 mt-3 text-base leading-snug text-muted sm:col-span-4 sm:col-start-9 sm:mt-0 sm:text-lg">
                {s.text}
              </p>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}

function Process({ t }: { t: T }) {
  return (
    <section className="bg-paper-2 py-[clamp(5rem,11vw,10rem)]">
      <div className="shell">
        <SectionHead index="B" label={t.processLabel} />
        <ol className="mt-12 grid gap-x-6 gap-y-14 sm:mt-20 sm:grid-cols-2 lg:grid-cols-4">
          {t.process.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 0.08} className="flex flex-col">
              <span className="display text-[clamp(4rem,8vw,7.5rem)] text-ink/10">{pad(i)}</span>
              <h3 className="mt-6 text-2xl font-medium tracking-[-0.03em]">{p.title}</h3>
              <p className="mt-2 max-w-[22ch] text-muted">{p.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Work({ t }: { t: T }) {
  return (
    <section className="shell py-[clamp(6rem,14vw,14rem)]">
      <SectionHead id="tood" index="C" label={t.workLabel} />
      <div className="mt-6 sm:mt-10">
        {t.work.map((w) => (
          <WorkRow key={w.name} w={w} t={t} />
        ))}
      </div>
    </section>
  )
}

function WorkRow({ w, t }: { w: T['work'][number]; t: T }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const x = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['6%', '-4%'])
  const active = w.status === 'active'

  const body = (
    <div ref={ref} className="group relative grid grid-cols-12 items-end gap-x-4 overflow-hidden border-b border-ink/12 py-10 sm:py-14">
      <motion.h3
        style={{ x }}
        className="display col-span-12 text-[clamp(4rem,15vw,15rem)] transition-colors duration-500 group-hover:text-signal lg:col-span-8"
      >
        {w.name}
      </motion.h3>
      <dl className="label col-span-12 mt-6 grid grid-cols-2 gap-y-2 text-muted sm:grid-cols-4 lg:col-span-4 lg:mt-0 lg:grid-cols-2 lg:pb-[1.4vw]">
        <dd className="text-ink">{w.kind}</dd>
        <dd>{w.note}</dd>
        <dd>{w.year}</dd>
        <dd className="flex items-center gap-2">
          <span className={`block size-1.5 rounded-full ${active ? 'animate-pulse bg-signal' : 'bg-ink'}`} />
          {active ? t.statusActive : t.statusDone}
          {w.url && <span className="ml-auto text-ink lg:ml-3">{t.visit} ↗</span>}
        </dd>
      </dl>
    </div>
  )

  return w.url ? (
    <a href={w.url} target="_blank" rel="noopener" className="block">
      {body}
    </a>
  ) : (
    body
  )
}

function Founder({ t }: { t: T }) {
  return (
    <section className="shell pb-[clamp(6rem,12vw,12rem)]">
      <Reveal>
        <a
          href={company.portfolio}
          className="group grid grid-cols-12 items-center gap-4 border-y border-ink/15 py-8"
        >
          <span className="label col-span-12 text-faint sm:col-span-3">{t.founderLabel}</span>
          <span className="col-span-10 text-2xl font-medium tracking-[-0.03em] sm:col-span-6 sm:text-3xl">
            {t.founderText}
          </span>
          <span className="label col-span-2 flex items-center justify-end gap-3 sm:col-span-3">
            <span className="hidden text-muted transition-colors group-hover:text-ink sm:inline">
              portfoolio.augustroosi.ee
            </span>
            <Arrow className="transition-transform duration-500 ease-out-expo group-hover:translate-x-1" />
          </span>
        </a>
      </Reveal>
    </section>
  )
}

function Contact({ t }: { t: T }) {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['35%', '0%'])
  const tel = company.phone.replace(/\s+/g, '')

  return (
    <footer ref={ref} id="kontakt" className="relative overflow-hidden bg-ink text-paper">
      <div aria-hidden className="gridlines pointer-events-none absolute inset-0 text-paper" />
      <div className="shell relative flex min-h-svh flex-col pt-28 pb-8 sm:pt-36">
        <SectionHead index="D" label={t.contactLabel} />

        <motion.h2 style={{ y }} className="display mt-16 text-[clamp(3.2rem,10vw,11rem)] sm:mt-24">
          {t.contactTitle[0]}
          <br />
          <span className="text-paper/40">{t.contactTitle[1]}</span>
        </motion.h2>

        <div className="mt-16 grid gap-10 sm:mt-24 md:grid-cols-12">
          <div className="md:col-span-7">
            <span className="label text-paper/40">{t.emailLabel}</span>
            <a
              href={`mailto:${company.email}`}
              className="mt-3 block break-all text-[clamp(1.6rem,3.6vw,3.25rem)] font-medium leading-tight tracking-[-0.04em] decoration-signal decoration-2 underline-offset-[0.2em] hover:underline"
            >
              {company.email}
            </a>
          </div>
          {company.phone && (
            <div className="md:col-span-3">
              <span className="label text-paper/40">{t.phoneLabel}</span>
              <a href={`tel:${tel}`} className="mt-3 block text-[clamp(1.25rem,2vw,1.75rem)] font-medium tracking-[-0.03em] hover:text-signal">
                {company.phone}
              </a>
            </div>
          )}
          <div className={company.phone ? 'md:col-span-2' : 'md:col-span-3 md:col-start-10'}>
            <span className="label text-paper/40">{t.locationLabel}</span>
            <p className="mt-3 text-[clamp(1.25rem,2vw,1.75rem)] font-medium tracking-[-0.03em]">{company.location}</p>
          </div>
        </div>

        <div className="label mt-auto grid gap-3 border-t border-paper/15 pt-5 text-paper/45 sm:grid-cols-4">
          <span>© {company.founded} {company.name}</span>
          <span>{t.regLabel} {company.regCode}</span>
          <span>{company.coords}</span>
          <a href="#top" className="transition-colors hover:text-paper sm:text-right">↑ AugustRoosi</a>
        </div>
      </div>
    </footer>
  )
}

function Arrow({ className = '' }: { className?: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden className={className}>
      <path d="M1 8h13M9 3l5 5-5 5" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}
