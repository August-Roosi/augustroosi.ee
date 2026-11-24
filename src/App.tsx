import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { company, copy, type Lang } from './content'
import { Reveal } from './components/Reveal'
import {
  ArrowRight,
  ArrowUpRight,
  Database,
  Globe,
  MoveDown,
  Smartphone,
  Sparkles,
  Workflow,
  type LucideIcon,
} from 'lucide-react'

// Same order as copy.*.services
const serviceIcons: LucideIcon[] = [Globe, Smartphone, Workflow, Sparkles, Database]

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
        <Services t={t} />
        <Work t={t} />
        <Team t={t} />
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
            <a href="#tiim" className="opacity-70 transition-opacity hover:opacity-100">{t.nav.team}</a>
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
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0])

  return (
    <section ref={ref} id="top" className="relative flex min-h-svh flex-col overflow-hidden">
      <div aria-hidden className="gridlines pointer-events-none absolute inset-0 text-ink" />

      <div className="shell relative my-auto pt-24 pb-28 sm:pt-28 sm:pb-32">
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
          <motion.div {...enter(reduce, 0.55)} className="md:col-span-6 md:col-start-1">
            <p className="text-xl leading-snug tracking-tight text-ink sm:text-2xl">{t.heroText}</p>
          </motion.div>
          <motion.div {...enter(reduce, 0.65)} className="flex md:col-span-4 md:col-start-9 md:justify-end">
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

      <motion.div style={{ opacity: fade }} className="absolute inset-x-0 bottom-5 flex justify-center sm:bottom-7">
        <motion.a
          href="#teenused"
          {...enter(reduce, 0.9)}
          className="label flex flex-col items-center gap-2 text-faint transition-colors hover:text-ink"
        >
          {t.scroll}
          <MoveDown aria-hidden size={22} strokeWidth={1.25} />
        </motion.a>
      </motion.div>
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
            <div className="group grid grid-cols-12 items-center gap-x-4 border-b border-ink/12 py-6 sm:py-9">
              <span className="col-span-2 flex sm:col-span-1">
                <ServiceIcon i={i} />
              </span>
              <h3 className="col-span-10 text-[clamp(1.9rem,5.2vw,5rem)] font-medium leading-[0.95] tracking-[-0.045em] transition-transform duration-700 ease-out-expo group-hover:translate-x-3 sm:col-span-11">
                {s.title}
              </h3>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}


function Work({ t }: { t: T }) {
  return (
    <section className="shell py-[clamp(6rem,14vw,14rem)]">
      <SectionHead id="tood" index="B" label={t.workLabel} />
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

  // Background clip: sources are attached only once the row is near the viewport.
  const videoRef = useRef<HTMLVideoElement>(null)
  const [near, setNear] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!w.video || !el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setNear(true)
          io.disconnect()
        }
      },
      { rootMargin: '100% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [w.video])
  useEffect(() => {
    if (near) videoRef.current?.load()
  }, [near])
  // Touch screens cannot hover: play while the row is on screen instead.
  useEffect(() => {
    const v = videoRef.current
    if (!near || !v || reduce || window.matchMedia('(hover: hover)').matches) return
    const io = new IntersectionObserver(
      ([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()),
      { threshold: 0.5 },
    )
    io.observe(v)
    return () => io.disconnect()
  }, [near, reduce])
  const play = () => videoRef.current?.play().catch(() => {})
  const pause = () => videoRef.current?.pause()
  const hideOnHover = w.video ? 'transition-opacity duration-500 group-hover:opacity-0' : ''

  const body = (
    <div
      ref={ref}
      onMouseEnter={w.video ? play : undefined}
      onMouseLeave={w.video ? pause : undefined}
      className={`group relative isolate grid grid-cols-12 items-end gap-x-4 overflow-hidden border-b border-ink/12 py-10 sm:py-14 ${w.video ? 'min-h-[clamp(30rem,70vh,46rem)] px-5 sm:px-8' : ''}`}
    >
      {w.video && (
        <>
          <video
            ref={videoRef}
            className="absolute inset-0 -z-20 size-full object-cover object-top"
            muted
            loop
            playsInline
            preload={near ? 'auto' : 'none'}
            poster={near ? `${w.video}-poster.webp` : undefined}
            aria-hidden
          >
            {near && <source src={`${w.video}.webm`} type="video/webm" />}
            {near && <source src={`${w.video}.mp4`} type="video/mp4" />}
          </video>
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-gradient-to-r from-paper via-paper/75 to-paper/45 transition-opacity duration-700 group-hover:opacity-0"
          />
        </>
      )}
      <motion.h3
        style={{ x }}
        className={`display col-span-12 text-[clamp(4rem,15vw,15rem)] lg:col-span-8 ${w.video ? hideOnHover : 'transition-colors duration-500 group-hover:text-signal'}`}
      >
        {w.name}
      </motion.h3>
      <div className={`col-span-12 mt-6 lg:col-span-4 lg:mt-0 lg:pb-[1.4vw] ${hideOnHover}`}>
        {w.features && (
          <ul className="mb-6 border-t border-ink/12">
            {w.features.map((f) => (
              <li key={f} className="flex items-center gap-3 border-b border-ink/12 py-2.5 text-[15px] tracking-tight text-ink">
                <span aria-hidden className="label text-faint">+</span>
                {f}
              </li>
            ))}
          </ul>
        )}
        <dl className="label grid grid-cols-2 gap-y-2 text-muted sm:grid-cols-4 lg:grid-cols-2">
          <dd className="text-ink">{w.kind}</dd>
          <dd>{w.note}</dd>
          <dd>{w.year}</dd>
          <dd className="flex items-center gap-2">
            <span className={`block size-1.5 shrink-0 rounded-full ${active ? 'animate-pulse bg-signal' : 'bg-ink'}`} />
            {w.statusText ?? (active ? t.statusActive : t.statusDone)}
            {w.url && <span className="ml-auto text-ink lg:ml-3">{t.visit} <ArrowUpRight aria-hidden size={12} strokeWidth={1.75} className="inline align-[-1px]" /></span>}
          </dd>
        </dl>
      </div>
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

function Team({ t }: { t: T }) {
  return (
    <section className="shell pb-[clamp(6rem,14vw,14rem)]">
      <SectionHead id="tiim" index="C" label={t.teamLabel} />
      <div className="mt-10 grid gap-x-6 gap-y-20 sm:mt-16 lg:grid-cols-2">
        {t.team.map((m, i) => (
          <Reveal key={m.name} delay={i * 0.1} className="flex flex-col">
            <h3 className="display text-[clamp(3rem,7vw,7rem)]">
              {m.name.split(' ').map((part) => (
                <span key={part} className="block">{part}</span>
              ))}
            </h3>
            <p className="mt-6 text-xl tracking-tight sm:text-2xl">{m.role}</p>
            <dl className="mt-10 border-t border-ink/12">
              {m.facts.map((f) => (
                <div key={f.label} className="grid grid-cols-12 items-baseline gap-x-4 border-b border-ink/12 py-4">
                  <dt className="label col-span-4 text-faint sm:col-span-3">{f.label}</dt>
                  <dd className="col-span-8 flex items-center gap-3 text-[17px] leading-snug tracking-tight sm:col-span-7">
                    {f.logo && (
                      <img
                        src={`/logos/${f.logo}.svg`}
                        alt={f.logo === 'ut' ? 'Tartu Ülikool' : 'EKA'}
                        className="h-6 w-auto shrink-0"
                      />
                    )}
                    {f.value}
                  </dd>
                  {f.note && <dd className="label col-span-8 col-start-5 mt-1 text-muted sm:col-span-2 sm:col-start-auto sm:mt-0 sm:text-right">{f.note}</dd>}
                </div>
              ))}
            </dl>
            {m.portfolio && (
              <a
                href={company.portfolio}
                className="group label mt-6 inline-flex items-center gap-3 self-start text-muted transition-colors hover:text-ink"
              >
                {t.portfolioLink}: portfoolio.augustroosi.ee
                <Arrow className="transition-transform duration-500 ease-out-expo group-hover:translate-x-1" />
              </a>
            )}
          </Reveal>
        ))}
      </div>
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

        <div className="label mt-auto grid gap-3 border-t border-paper/15 pt-5 text-paper/45 sm:grid-cols-3">
          <span>© {company.founded} {company.name}</span>
          <span>{t.regLabel} {company.regCode}</span>
          <a href="#top" className="transition-colors hover:text-paper sm:text-right">↑ AugustRoosi</a>
        </div>
      </div>
    </footer>
  )
}

function Arrow({ className = '' }: { className?: string }) {
  return <ArrowRight aria-hidden size={16} strokeWidth={1.5} className={className} />
}

function ServiceIcon({ i }: { i: number }) {
  const Icon = serviceIcons[i]
  return (
    <Icon
      aria-hidden
      strokeWidth={1.25}
      className="size-[clamp(1.75rem,3.4vw,3.25rem)] text-ink transition-colors duration-500 group-hover:text-signal"
    />
  )
}
