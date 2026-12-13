export default function ShowCard({ show }) {
  return (
    <li className="rounded-lg border border-subtle bg-surface p-3 shadow-card">
      <img
        src={show.image.medium}
        alt={`${show.name} poster`}
        className="aspect-[2/3] w-full rounded-lg object-cover"
      />
      <h2 className="mt-3 font-semibold text-primary">{show.name}</h2>
      <p className="mt-1 text-sm text-secondary">{show.genres.join(', ')}</p>
      <p className="mt-1 text-sm text-secondary">{show.premiered.slice(0, 4)}</p>
    </li>
  )
}
