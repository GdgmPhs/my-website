import { useState } from 'react'
import { ABOUT_SECTION_CONTENT } from '../content/aboutContent'

function AboutSection() {
  const [hasImageError, setHasImageError] = useState(false)
  const showImageFallback = hasImageError || !ABOUT_SECTION_CONTENT.portraitSrc

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      aria-describedby="about-description"
      className="relative scroll-mt-32 overflow-hidden border-t border-slate-900/10 bg-[radial-gradient(circle_at_left,_rgba(14,165,233,0.08),_transparent_34%),linear-gradient(180deg,_#eef6ff_0%,_#f8fafc_100%)] px-6 py-20 dark:border-white/10 dark:bg-[radial-gradient(circle_at_left,_rgba(56,189,248,0.12),_transparent_32%),linear-gradient(180deg,_#0f172a_0%,_#020617_100%)] sm:px-10"
    >
      <div className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-cyan-500/35 to-transparent dark:via-cyan-400/40 sm:inset-x-10" />

      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center">
        <div className="relative">
          <div className="absolute -inset-4 rounded-[2.25rem] bg-[radial-gradient(circle_at_top,_rgba(6,182,212,0.18),_transparent_58%)] blur-2xl dark:bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.2),_transparent_56%)]" />
          <div className="relative overflow-hidden rounded-[2rem] border border-slate-900/10 bg-white/65 p-3 shadow-[0_32px_80px_-40px_rgba(15,23,42,0.28)] backdrop-blur-sm dark:border-white/10 dark:bg-white/6 dark:shadow-none">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-[linear-gradient(180deg,_rgba(14,165,233,0.18)_0%,_rgba(255,255,255,0.9)_100%)] dark:bg-[linear-gradient(180deg,_rgba(14,165,233,0.18)_0%,_rgba(15,23,42,0.92)_100%)]">
              {showImageFallback ? (
                <div className="flex h-full flex-col justify-end bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.24),_transparent_42%),linear-gradient(180deg,_rgba(255,255,255,0.92)_0%,_rgba(226,232,240,0.88)_100%)] p-8 dark:bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.2),_transparent_40%),linear-gradient(180deg,_rgba(15,23,42,0.94)_0%,_rgba(2,6,23,0.96)_100%)]">
                  <span className="inline-flex w-fit rounded-full border border-cyan-500/20 bg-cyan-500/10 px-4 py-1 text-xs font-medium uppercase tracking-[0.28em] text-cyan-700 dark:border-cyan-400/20 dark:bg-cyan-400/10 dark:text-cyan-200">
                    Portrait
                  </span>
                  <p className="mt-5 max-w-sm text-2xl font-semibold leading-tight text-slate-950 dark:text-white">
                    人物图暂时不可用，但关于我的内容仍然保持完整可读。
                  </p>
                </div>
              ) : (
                <img
                  alt={ABOUT_SECTION_CONTENT.portraitAlt}
                  className="h-full w-full object-cover object-center"
                  decoding="async"
                  loading="lazy"
                  onError={() => setHasImageError(true)}
                  src={ABOUT_SECTION_CONTENT.portraitSrc}
                />
              )}

              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-[linear-gradient(180deg,_rgba(15,23,42,0)_0%,_rgba(15,23,42,0.3)_100%)] dark:bg-[linear-gradient(180deg,_rgba(2,6,23,0)_0%,_rgba(2,6,23,0.5)_100%)]" />
            </div>
          </div>
        </div>

        <div className="relative">
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-cyan-700 dark:text-cyan-200">
            {ABOUT_SECTION_CONTENT.eyebrow}
          </p>
          <h2
            id="about-heading"
            className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-4xl lg:text-[2.8rem]"
          >
            {ABOUT_SECTION_CONTENT.title}
          </h2>

          <div
            id="about-description"
            className="mt-8 space-y-5 text-base leading-8 text-slate-600 dark:text-slate-300 sm:text-lg"
          >
            {ABOUT_SECTION_CONTENT.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <span className="inline-flex min-h-11 items-center rounded-full border border-cyan-500/20 bg-cyan-500/10 px-5 py-3 text-sm font-semibold tracking-[0.2em] text-cyan-700 shadow-[0_20px_45px_-35px_rgba(6,182,212,0.35)] dark:border-cyan-400/20 dark:bg-cyan-400/10 dark:text-cyan-200 dark:shadow-none">
              {ABOUT_SECTION_CONTENT.brandTag}
            </span>
            <span className="rounded-full border border-slate-900/10 bg-white/75 px-4 py-2 text-sm text-slate-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-400">
              Personal narrative + product mindset + AI-native expression
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
