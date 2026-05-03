import { NAV_ITEMS, SITE_PROFILE } from '../content/siteContent'

function TopNavigation() {
  return (
    <header className="fixed inset-x-0 top-0 z-30 px-4 pt-4 sm:px-6 sm:pt-5">
      <nav
        aria-label="主导航"
        className="mx-auto max-w-6xl rounded-full border border-slate-900/10 bg-white/75 shadow-[0_20px_50px_-30px_rgba(15,23,42,0.35)] backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/70 dark:shadow-[0_20px_50px_-34px_rgba(8,145,178,0.45)]"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-5">
          <a
            className="shrink-0 text-sm font-semibold uppercase tracking-[0.28em] text-slate-950 transition hover:text-cyan-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500 dark:text-white dark:hover:text-cyan-200 dark:focus-visible:outline-cyan-300"
            href="#home"
          >
            {SITE_PROFILE.brandName}
          </a>

          <ul className="flex w-full flex-wrap items-center justify-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300 sm:w-auto sm:justify-end">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  className="inline-flex min-h-10 items-center rounded-full border border-transparent px-4 py-2 transition hover:border-slate-900/10 hover:bg-white/70 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500 dark:hover:border-white/10 dark:hover:bg-white/10 dark:hover:text-white dark:focus-visible:outline-cyan-300"
                  href={item.href}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  )
}

export default TopNavigation
