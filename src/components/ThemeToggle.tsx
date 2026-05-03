type Theme = 'light' | 'dark'

type ThemeToggleProps = {
  theme: Theme
  onToggle: () => void
}

function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const isDark = theme === 'dark'

  return (
    <button
      aria-label="切换亮色和暗色模式"
      aria-pressed={isDark}
      className="inline-flex min-h-12 items-center gap-3 rounded-full border border-slate-900/10 bg-white/80 px-4 py-2 text-sm font-medium text-slate-700 backdrop-blur-sm transition hover:border-cyan-400/40 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500 dark:border-white/10 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:border-cyan-300/40 dark:hover:text-white dark:focus-visible:outline-cyan-300"
      onClick={onToggle}
      type="button"
    >
      <span className="text-xs uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">
        Theme
      </span>
      <span className="inline-flex items-center rounded-full bg-slate-900 px-3 py-1 text-slate-50 dark:bg-cyan-300 dark:text-slate-950">
        {isDark ? 'Dark' : 'Light'}
      </span>
    </button>
  )
}

export default ThemeToggle
