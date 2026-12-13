export default function SearchForm({ onSearch }) {
  function handleSubmit(event) {
    event.preventDefault()
    onSearch(new FormData(event.currentTarget).get('query').trim())
  }

  return (
    <form role="search" onSubmit={handleSubmit} className="mb-8 flex gap-2">
      <input
        type="search"
        name="query"
        aria-label="Search by show title"
        placeholder="Search by show title"
        autoComplete="off"
        className="min-w-0 flex-1 rounded-lg border border-subtle bg-surface px-4 py-2 text-primary placeholder:text-muted"
      />
      <button
        type="submit"
        className="cursor-pointer rounded-lg border border-subtle bg-surface px-4 py-2 font-medium text-primary hover:bg-surface-hover"
      >
        Search
      </button>
    </form>
  )
}
