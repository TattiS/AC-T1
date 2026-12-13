import { useState } from 'react'

export default function ThemeToggle() {
  // The inline script in index.html has already applied the saved theme.
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme)
  const nextTheme = theme === 'dark' ? 'light' : 'dark'

  function handleClick() {
    document.documentElement.dataset.theme = nextTheme
    setTheme(nextTheme)
    try {
      localStorage.setItem('theme', nextTheme)
    } catch {
      // Storage is blocked or full: the theme still switches, but is not saved.
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={`Switch to ${nextTheme} theme`}
      className="shrink-0 cursor-pointer rounded-lg border border-subtle bg-surface p-2 text-primary hover:bg-surface-hover"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-5"
      >
        {theme === 'dark' ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </>
        ) : (
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
        )}
      </svg>
    </button>
  )
}
