import { useEffect, useRef, useState } from 'react'
import { company, copy, type Lang, type Project, type ProjectId } from './content'

type Copy = (typeof copy)[Lang]
const LANG_KEY = 'ar-lang'

function initialLang(): Lang {
  try {
    return localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'et'
  } catch {
    return 'et'
  }
}

export default function App() {
  const [lang, setLang] = useState<Lang>(initialLang)
  const [activeProject, setActiveProject] = useState<ProjectId | null>(null)
  const t = copy[lang]
  const project = t.projects.find((item) => item.id === activeProject)

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      localStorage.setItem(LANG_KEY, lang)
    } catch {
      // Language switching also works without browser storage.
    }
  }, [lang])

  return (
    <>
      <a className="skip-link" href="#main">{t.skipLink}</a>
      <Header lang={lang} setLang={setLang} t={t} />
      <main id="main">
        <section className="intro" aria-labelledby="wordmark">
          <h1 id="wordmark" className="wordmark" aria-label="AugustRoosi">
            <svg viewBox="0 0 1000 150" aria-hidden="true" focusable="false">
              <text x="-3" y="145" fontSize="200" textLength="1006" lengthAdjust="spacingAndGlyphs">AUGUSTROOSI</text>
            </svg>
          </h1>
        </section>

        <section id="tood" className="work shell" aria-labelledby="work-title">
          <div className="section-label work-label">
            <h2 id="work-title">{t.selectedWork}</h2>
          </div>
          <div className="projects">
            {t.projects.map((item) => (
              <ProjectCard key={item.id} project={item} t={t} onOpen={() => setActiveProject(item.id)} />
            ))}
          </div>
        </section>

        <section id="meist" className="about shell section-space" aria-labelledby="about-title">
          <div className="section-label"><h2 id="about-title">{t.nav.about}</h2></div>
          <div className="about-body">
            <div className="about-copy">
              <p><span className="about-first-word">{t.aboutText.split(' ')[0]}</span>{t.aboutText.slice(t.aboutText.indexOf(' '))}</p>
              <ul className="services" aria-label={t.servicesLabel}>
                {t.services.map((service) => <li key={service}>{service}</li>)}
              </ul>
            </div>
          </div>
        </section>

        <section id="tiim" className="team shell section-space" aria-labelledby="team-title">
          <div className="section-label">
            <h2 id="team-title">{t.nav.team}</h2>
          </div>
          <div className="team-grid">
            {t.team.map((person) => (
              <article className="person" key={person.name}>
                <p className="person-role">{person.role}</p>
                <h3>{person.name.split(' ').map((name) => <span key={name}>{name}</span>)}</h3>
                {person.description && <p className="person-description">{person.description}</p>}
                <p className="person-education">{person.education}</p>
                {person.portfolio && <a className="text-link person-link" data-umami-event="open-portfolio" data-umami-event-person={person.name} href={person.portfolio} target="_blank" rel="noopener noreferrer">{person.portfolioLabel ?? t.portfolio}</a>}
                {person.posters && (
                  <div className="person-posters">
                    {person.posters.map((poster) => (
                      <a key={poster.src} href={poster.src} target="_blank" rel="noopener noreferrer">
                        <img src={poster.src} alt={poster.alt} width={poster.width} height={poster.height} loading="lazy" />
                      </a>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer t={t} />
      {project && <ProjectGallery project={project} t={t} onClose={() => setActiveProject(null)} />}
    </>
  )
}

function Header({ lang, setLang, t }: { lang: Lang; setLang: (lang: Lang) => void; t: Copy }) {
  return (
    <header id="top" className="header shell">
      <a className="brand" href="#top" aria-label="AugustRoosi">AR<span aria-hidden="true">.</span></a>
      <nav className="navigation" aria-label={lang === 'et' ? 'Peamenüü' : 'Main navigation'}>
        <a href="#tood">{t.nav.work}</a>
        <a href="#meist">{t.nav.about}</a>
        <a href="#tiim">{t.nav.team}</a>
        <a href="#kontakt">{t.nav.contact}</a>
      </nav>
      <div className="languages" role="group" aria-label="Keel / Language">
        {(['et', 'en'] as const).map((language) => (
          <button key={language} type="button" onClick={() => setLang(language)} aria-pressed={lang === language} lang={language}>
            {language.toUpperCase()}
          </button>
        ))}
      </div>
    </header>
  )
}

function ProjectCard({ project, t, onOpen }: { project: Project; t: Copy; onOpen: () => void }) {
  return (
    <article className={`project project-${project.id}`}>
      <button className="project-visual" type="button" onClick={onOpen} data-umami-event="open-project" data-umami-event-project={project.name} aria-label={`${t.viewProject}: ${project.name}`} aria-haspopup="dialog">
        {project.id === 'otekse' ? (
          <>
            <img className="otekse-cover" src="/work/otekse-poster.webp" alt="Õtekse" width="1600" height="1000" fetchPriority="high" />
            <span className="study-preview" aria-hidden="true">
              <img src="/work/otekse-studies.webp" alt="" width="1152" height="778" />
            </span>
          </>
        ) : (
          <span className="vihku-covers">
            <span className="notebook-crop notebook-front">
              <img src="/work/vihku-front.webp" alt={project.images[0].caption} width="1868" height="1018" loading="lazy" />
            </span>
            <img className="notebook-back" src="/work/vihku-back.webp" alt={project.images[1].caption} width="1866" height="1020" loading="lazy" />
          </span>
        )}
        <span className="project-open">{t.projectAction}<span className="plus" aria-hidden="true">+</span></span>
      </button>
      <div className="project-caption">
        <h3><button type="button" onClick={onOpen} data-umami-event="open-project" data-umami-event-project={project.name} aria-haspopup="dialog">{project.name}</button></h3>
        <a className="text-link" data-umami-event="visit-project-site" data-umami-event-project={project.name} href={project.url} target="_blank" rel="noopener noreferrer">{t.visitSite}</a>
      </div>
    </article>
  )
}

function ProjectGallery({ project, t, onClose }: { project: Project; t: Copy; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    const overflow = document.body.style.overflow
    dialog?.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = overflow
    }
  }, [])

  return (
    <dialog
      ref={ref}
      className="project-dialog"
      aria-labelledby="gallery-title"
      onClose={onClose}
      onClick={(event) => { if (event.target === event.currentTarget) ref.current?.close() }}
    >
      <div className="gallery-inner">
        <div className="gallery-header">
          <h2 id="gallery-title">{project.name}</h2>
          <button className="close-button" type="button" onClick={() => ref.current?.close()}>{t.close}<span aria-hidden="true">×</span></button>
        </div>
        <div className="gallery-intro">
          <p>{project.description}</p>
          <a className="text-link" data-umami-event="visit-project-site" data-umami-event-project={project.name} href={project.url} target="_blank" rel="noopener noreferrer">{t.visitSite}</a>
        </div>
        {project.id === 'vihku' && <p className="gallery-note">{t.galleryNote}</p>}
        <div className="gallery-images">
          {project.images.map((image, index) => (
            <figure key={image.src} className={image.board ? `gallery-board gallery-board-${image.board}` : undefined}>
              <a className="gallery-original" href={image.src} target="_blank" rel="noopener noreferrer" aria-label={`${t.fullSize}: ${image.caption}`}>
                <img src={image.src} alt={image.caption} width={image.width} height={image.height} loading={index === 0 ? 'eager' : 'lazy'} />
              </a>
              <figcaption>{image.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </dialog>
  )
}

function Footer({ t }: { t: Copy }) {
  return (
    <footer id="kontakt" className="footer shell section-space">
      <div className="section-label"><h2>{t.nav.contact}</h2></div>
      <div className="footer-contact">
        <p>{t.contactTitle}</p>
        <a className="text-link" data-umami-event="contact-email" href={`mailto:${company.email}`}>{company.email}</a>
      </div>
      <div className="footer-meta">
        <span>© {company.name}</span>
        <span>{t.regLabel} {company.regCode}</span>
        <a href="#top">AugustRoosi</a>
      </div>
    </footer>
  )
}
