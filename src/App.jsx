import { useEffect, useState } from 'react'
import { Toaster, toast } from 'sonner'
import { fetchTopShows } from './api/tvmaze.js'
import Loader from './components/Loader.jsx'
import ShowCard from './components/ShowCard.jsx'

const toasterStyle = {
  '--normal-bg': 'var(--bg-surface)',
  '--normal-text': 'var(--text-primary)',
  '--normal-border': 'var(--border-subtle)',
}

export default function App() {
  const [shows, setShows] = useState([])
  const [status, setStatus] = useState('loading')
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    fetchTopShows(controller.signal)
      .then((topShows) => {
        if (controller.signal.aborted) return
        setShows(topShows)
        setStatus('success')
      })
      .catch((error) => {
        if (controller.signal.aborted) return
        console.error(error)
        setStatus('error')
        toast.error('Failed to load shows. Please try again.', { id: `shows-error-${attempt}` })
      })

    return () => controller.abort()
  }, [attempt])

  function handleRetry() {
    toast.dismiss(`shows-error-${attempt}`)
    setStatus('loading')
    setAttempt((current) => current + 1)
  }

  return (
    <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-4 py-8">
      <h1 className="mb-8 text-3xl font-bold text-primary">TV Show Catalog</h1>

      <main className="flex-1">
        {status === 'loading' && <Loader />}

        {status === 'error' && (
          <div className="flex flex-col items-center gap-4 py-24">
            <p className="text-secondary">Couldn't load shows.</p>
            <button
              type="button"
              onClick={handleRetry}
              className="cursor-pointer rounded-lg border border-subtle bg-surface px-4 py-2 font-medium text-primary hover:bg-surface-hover"
            >
              Try again
            </button>
          </div>
        )}

        {status === 'success' && (
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {shows.map((show) => (
              <ShowCard key={show.id} show={show} />
            ))}
          </ul>
        )}
      </main>

      <footer className="mt-8 text-sm text-secondary">
        Data provided by{' '}
        <a href="https://www.tvmaze.com" className="underline hover:text-primary">
          TVmaze
        </a>
      </footer>

      <Toaster style={toasterStyle} />
    </div>
  )
}
