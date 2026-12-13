import { useEffect, useState } from 'react'
import { Toaster, toast } from 'sonner'
import { fetchTopShows, searchShows } from './api/tvmaze.js'
import Loader from './components/Loader.jsx'
import SearchForm from './components/SearchForm.jsx'
import ShowCard from './components/ShowCard.jsx'
import ShowModal from './components/ShowModal.jsx'
import ThemeToggle from './components/ThemeToggle.jsx'

const toasterStyle = {
  '--normal-bg': 'var(--bg-surface)',
  '--normal-text': 'var(--text-primary)',
  '--normal-border': 'var(--border-subtle)',
}

export default function App() {
  const [shows, setShows] = useState([])
  const [status, setStatus] = useState('loading')
  const [selectedShow, setSelectedShow] = useState(null)
  // Every search or retry bumps attempt, so repeating the same query still refetches.
  const [request, setRequest] = useState({ query: '', attempt: 0 })

  useEffect(() => {
    const controller = new AbortController()

    const pendingShows = request.query
      ? searchShows(request.query, controller.signal)
      : fetchTopShows(controller.signal)

    pendingShows
      .then((loadedShows) => {
        if (controller.signal.aborted) return
        setShows(loadedShows)
        setStatus('success')
      })
      .catch((error) => {
        if (controller.signal.aborted) return
        console.error(error)
        setStatus('error')
        toast.error('Failed to load shows. Please try again.', {
          id: `shows-error-${request.attempt}`,
        })
      })

    return () => controller.abort()
  }, [request])

  function loadShows(query) {
    toast.dismiss(`shows-error-${request.attempt}`)
    setStatus('loading')
    setRequest((current) => ({ query, attempt: current.attempt + 1 }))
  }

  return (
    <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-4 py-8">
      <header className="mb-8 flex items-center justify-between gap-4">
        <h1 className="text-3xl font-bold text-primary">TV Show Catalog</h1>
        <ThemeToggle />
      </header>

      <SearchForm onSearch={loadShows} />

      <main className="flex-1">
        {status === 'loading' && <Loader />}

        {status === 'error' && (
          <div className="flex flex-col items-center gap-4 py-24">
            <p className="text-secondary">Couldn't load shows.</p>
            <button
              type="button"
              onClick={() => loadShows(request.query)}
              className="cursor-pointer rounded-lg border border-subtle bg-surface px-4 py-2 font-medium text-primary hover:bg-surface-hover"
            >
              Try again
            </button>
          </div>
        )}

        {status === 'success' && shows.length === 0 && (
          <p role="status" className="py-24 text-center break-words text-secondary">
            No shows found for "{request.query}". Try full words from the title.
          </p>
        )}

        {status === 'success' && shows.length > 0 && (
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {shows.map((show) => (
              <ShowCard key={show.id} show={show} onSelect={setSelectedShow} />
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

      {selectedShow && (
        <ShowModal show={selectedShow} onClose={() => setSelectedShow(null)} />
      )}

      <Toaster style={toasterStyle} />
    </div>
  )
}
