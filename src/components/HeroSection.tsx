import ParticleBackground from './ParticleBackground'
import ThemeToggle from './ThemeToggle'
import { SITE_PROFILE } from '../content/siteContent'

type Theme = 'light' | 'dark'

type HeroSectionProps = {
  theme: Theme
  onToggleTheme: () => void
}

function HeroSection({ theme, onToggleTheme }: HeroSectionProps) {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      aria-describedby="hero-summary"
      className="relative flex min-h-dvh scroll-mt-28 items-center justify-center overflow-hidden px-6 pb-20 pt-40 sm:px-10 sm:pb-20 sm:pt-32"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(14,165,233,0.16),_transparent_40%),linear-gradient(180deg,_#f8fbff_0%,_#e2eefb_48%,_#dbeafe_100%)] dark:bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.18),_transparent_42%),linear-gradient(180deg,_#020617_0%,_#0f172a_45%,_#111827_100%)]" />
      <ParticleBackground theme={theme} />
      <div className="absolute inset-x-6 top-32 h-px bg-gradient-to-r from-transparent via-cyan-500/35 to-transparent dark:via-cyan-400/40 sm:inset-x-10 sm:top-28" />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center text-center">
        <div className="mb-10 flex w-full justify-end sm:mb-12">
          <ThemeToggle onToggle={onToggleTheme} theme={theme} />
        </div>

        <span className="inline-flex items-center rounded-full border border-cyan-500/20 bg-cyan-500/10 px-4 py-1 text-sm font-medium uppercase tracking-[0.24em] text-cyan-700 dark:border-cyan-400/20 dark:bg-cyan-400/10 dark:text-cyan-200">
          {SITE_PROFILE.siteLabel}
        </span>

        <h1
          id="hero-heading"
          className="mt-8 max-w-4xl text-5xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-6xl lg:text-7xl"
        >
          {SITE_PROFILE.brandName}
        </h1>

        <p className="mt-4 text-lg font-medium text-cyan-700 dark:text-cyan-200 sm:text-xl">
          {SITE_PROFILE.role}
        </p>

        <p
          id="hero-summary"
          className="mt-6 max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-300 sm:text-lg"
        >
          {SITE_PROFILE.summary}
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-cyan-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500 dark:bg-cyan-400 dark:text-slate-950 dark:hover:bg-cyan-300 dark:focus-visible:outline-cyan-300"
            href="#projects"
          >
            {SITE_PROFILE.projectCtaLabel}
          </a>
          <span className="rounded-full border border-slate-900/10 bg-white/50 px-4 py-2 text-sm text-slate-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-400">
            {SITE_PROFILE.techStack}
          </span>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
