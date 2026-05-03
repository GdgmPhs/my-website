import { useState } from 'react'
import type { ProjectItem } from '../content/projectContent'

type ProjectCardProps = {
  project: ProjectItem
}

function ProjectCard({ project }: ProjectCardProps) {
  const [hasImageError, setHasImageError] = useState(false)
  const showImageFallback = hasImageError || !project.imageSrc

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-slate-900/10 bg-white/85 shadow-[0_30px_80px_-38px_rgba(15,23,42,0.28)] transition duration-300 hover:-translate-y-1 hover:border-cyan-500/30 hover:shadow-[0_36px_90px_-42px_rgba(6,182,212,0.28)] dark:border-white/10 dark:bg-white/5 dark:shadow-none dark:hover:border-cyan-400/30 dark:hover:bg-white/7">
      <div className="relative aspect-[4/3] overflow-hidden border-b border-slate-900/10 bg-[radial-gradient(circle_at_top,_rgba(14,165,233,0.14),_transparent_48%),linear-gradient(180deg,_rgba(255,255,255,0.92)_0%,_rgba(226,232,240,0.9)_100%)] dark:border-white/10 dark:bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.22),_transparent_42%),linear-gradient(180deg,_rgba(2,6,23,0.95)_0%,_rgba(15,23,42,0.94)_100%)]">
        {showImageFallback ? (
          <div className="flex h-full items-end justify-between px-6 py-5">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.32em] text-cyan-700 dark:text-cyan-200">
                Preview
              </p>
              <p className="mt-3 text-2xl font-semibold text-slate-950 dark:text-white">{project.name}</p>
            </div>
            <div className="rounded-full border border-cyan-500/20 bg-white/70 px-4 py-2 text-xs uppercase tracking-[0.24em] text-slate-600 dark:border-cyan-400/20 dark:bg-slate-950/70 dark:text-slate-300">
              Unavailable
            </div>
          </div>
        ) : (
          <img
            alt={project.imageAlt}
            className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
            loading="lazy"
            onError={() => setHasImageError(true)}
            src={project.imageSrc}
          />
        )}

        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,_rgba(15,23,42,0)_0%,_rgba(15,23,42,0.2)_100%)] dark:bg-[linear-gradient(180deg,_rgba(2,6,23,0)_0%,_rgba(2,6,23,0.36)_100%)]" />
        <div className="absolute inset-x-4 top-4 flex items-center justify-between">
          <span className="rounded-full border border-white/45 bg-white/60 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-700 backdrop-blur-sm dark:border-white/12 dark:bg-slate-950/65 dark:text-slate-200">
            Featured
          </span>
          <span className="rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.24em] text-cyan-700 dark:border-cyan-400/20 dark:bg-cyan-400/10 dark:text-cyan-200">
            GitHub
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-5 p-6">
        <div className="space-y-3">
          <h3 className="text-2xl font-semibold tracking-tight text-slate-950 dark:text-white">{project.name}</h3>
          <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">{project.insight}</p>
        </div>

        <a
          className="mt-auto inline-flex min-h-11 items-center justify-between gap-3 rounded-full border border-slate-900/10 bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:border-cyan-500/40 hover:bg-cyan-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500 dark:border-white/10 dark:bg-white/8 dark:text-slate-100 dark:hover:border-cyan-300/40 dark:hover:bg-cyan-300 dark:hover:text-slate-950 dark:focus-visible:outline-cyan-300"
          href={project.githubUrl}
          rel="noreferrer"
          target="_blank"
        >
          <span>查看 GitHub</span>
          <span aria-hidden="true" className="text-base transition group-hover:translate-x-0.5">
            ↗
          </span>
        </a>
      </div>
    </article>
  )
}

export default ProjectCard
