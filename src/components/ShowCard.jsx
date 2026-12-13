import { getYear } from '../utils/date.js'

export default function ShowCard({ show, onSelect }) {
  const year = getYear(show.premiered)

  return (
    <li className="relative rounded-lg border border-subtle bg-surface p-3 shadow-card hover:bg-surface-hover has-focus-visible:outline-2 has-focus-visible:outline-offset-2">
      {show.image?.medium ? (
        <img
          src={show.image.medium}
          alt={`${show.name} poster`}
          className="aspect-[2/3] w-full rounded-lg object-cover"
        />
      ) : (
        <div className="flex aspect-[2/3] w-full items-center justify-center rounded-lg border border-subtle bg-surface-hover text-sm text-secondary">
          No poster
        </div>
      )}
      <h2 className="mt-3 font-semibold text-primary">
        {/* The ::after layer covers the whole card, so a click anywhere on it hits the button. */}
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={() => onSelect(show)}
          className="max-w-full cursor-pointer text-left outline-none after:absolute after:inset-0 after:rounded-lg"
        >
          {show.name}
        </button>
      </h2>
      {show.genres.length > 0 && (
        <p className="mt-1 text-sm text-secondary">{show.genres.join(', ')}</p>
      )}
      {year !== null && (
        <p className="mt-1 text-sm text-secondary">{year}</p>
      )}
    </li>
  )
}
