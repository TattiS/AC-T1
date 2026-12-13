export default function Loader() {
  return (
    <div role="status" className="flex flex-col items-center gap-4 py-24 text-secondary">
      <span
        aria-hidden="true"
        className="size-10 animate-spin rounded-full border-4 border-subtle border-t-current"
      />
      Loading shows…
    </div>
  )
}
