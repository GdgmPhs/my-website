import AboutSection from './components/AboutSection'
import { useEffect, useState } from 'react'
import HeroSection from './components/HeroSection'
import ProjectSection from './components/ProjectSection'
import TopNavigation from './components/TopNavigation'
import { CONTENT_SECTIONS } from './content/siteContent'

type Theme = 'light' | 'dark'

const THEME_STORAGE_KEY = 'my-website-theme'
const CONTENT_SECTION_CLASSNAME =
  'scroll-mt-32 border-t border-slate-900/10 bg-slate-50 px-6 py-20 dark:border-white/10 dark:bg-slate-950 sm:px-10'

function getInitialTheme(): Theme {
  if (typeof document !== 'undefined') {
    return document.documentElement.classList.contains('dark') ? 'dark' : 'light'
  }

  return 'light'
}

function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)

  useEffect(() => {
    const root = document.documentElement

    root.classList.toggle('dark', theme === 'dark')
    root.style.colorScheme = theme

    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme)
    } catch {
      // Ignore storage failures and keep the in-memory theme.
    }
  }, [theme])

  const handleToggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'))
  }

  return (
    <>
      <TopNavigation />
      <main className="min-h-dvh overflow-x-hidden bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-slate-50">
        <HeroSection onToggleTheme={handleToggleTheme} theme={theme} />
        <AboutSection />
        <ProjectSection />

        {CONTENT_SECTIONS.map((section) => {
          const headingId = `${section.id}-heading`
          const descriptionId = `${section.id}-description`

          return (
            <section
              id={section.id}
              key={section.id}
              aria-labelledby={headingId}
              aria-describedby={descriptionId}
              className={CONTENT_SECTION_CLASSNAME}
            >
              <div className="mx-auto max-w-6xl">
                <div className="max-w-2xl">
                  <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-700 dark:text-cyan-200">
                    {section.eyebrow}
                  </p>
                  <h2
                    id={headingId}
                    className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-4xl"
                  >
                    {section.title}
                  </h2>
                  <p
                    id={descriptionId}
                    className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300"
                  >
                    {section.description}
                  </p>
                </div>

                <div className="mt-10 rounded-3xl border border-slate-900/10 bg-white p-8 text-slate-600 shadow-[0_20px_60px_-32px_rgba(15,23,42,0.25)] dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:shadow-none">
                  {section.content}
                </div>
              </div>
            </section>
          )
        })}
      </main>
    </>
  )
}

export default App
