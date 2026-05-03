import ProjectCard from './ProjectCard'
import { PROJECTS, PROJECT_SECTION_CONTENT } from '../content/projectContent'

function ProjectSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      aria-describedby="projects-description"
      className="relative scroll-mt-32 overflow-hidden border-t border-slate-900/10 bg-[radial-gradient(circle_at_top,_rgba(14,165,233,0.08),_transparent_46%),linear-gradient(180deg,_#f8fafc_0%,_#eef6ff_100%)] px-6 py-20 dark:border-white/10 dark:bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.12),_transparent_46%),linear-gradient(180deg,_#020617_0%,_#0f172a_100%)] sm:px-10"
    >
      <div className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-cyan-500/35 to-transparent dark:via-cyan-400/40 sm:inset-x-10" />

      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-cyan-700 dark:text-cyan-200">
              {PROJECT_SECTION_CONTENT.eyebrow}
            </p>
            <h2
              id="projects-heading"
              className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-4xl lg:text-[2.8rem]"
            >
              {PROJECT_SECTION_CONTENT.title}
            </h2>
            <p
              id="projects-description"
              className="mt-4 text-base leading-8 text-slate-600 dark:text-slate-300 sm:text-lg"
            >
              {PROJECT_SECTION_CONTENT.description}
            </p>
          </div>

          <p className="max-w-md rounded-full border border-slate-900/10 bg-white/70 px-5 py-3 text-sm text-slate-600 shadow-[0_20px_45px_-35px_rgba(15,23,42,0.28)] dark:border-white/10 dark:bg-white/6 dark:text-slate-300 dark:shadow-none">
            {PROJECT_SECTION_CONTENT.helper}
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2 2xl:grid-cols-4">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProjectSection
