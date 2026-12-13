import { useEffect, useRef } from 'react'
import { formatDate } from '../utils/date.js'

// The API sends the summary as HTML. Only its text is kept, split into paragraphs.
function getParagraphs(html) {
  const marked = (html ?? '').replace(/\s+/g, ' ').replace(/<\/p>|<br\s*\/?>/gi, '\n')
  const { body } = new DOMParser().parseFromString(marked, 'text/html')
  return body.textContent
    .split('\n')
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)
}

// A rating of 0 is a real value, so falsy checks do not fit here.
function hasValue(value) {
  return value !== null && value !== undefined && value !== ''
}

function Field({ label, children }) {
  return (
    <>
      <dt className="text-secondary">{label}</dt>
      <dd className="min-w-0 break-words text-primary">{children}</dd>
    </>
  )
}

export default function ShowModal({ show, onClose }) {
  const dialogRef = useRef(null)
  const pressStartedOnBackdrop = useRef(false)

  const { name, type } = show
  const premiered = formatDate(show.premiered)
  const genres = (show.genres ?? []).filter(hasValue)
  const rating = show.rating?.average
  const paragraphs = getParagraphs(show.summary)
  const hasDetails =
    hasValue(type) || genres.length > 0 || hasValue(rating) || hasValue(premiered)

  useEffect(() => {
    if (!dialogRef.current.open) dialogRef.current.showModal()
  }, [])

  // The close event can arrive late, and a card opened before it would be ignored.
  // So the parent is told at once. close() comes first: it returns focus to the card.
  function closeModal() {
    dialogRef.current.close()
    onClose()
  }

  // The content fills the dialog, so only a backdrop event targets the dialog itself.
  function handlePointerDown(event) {
    pressStartedOnBackdrop.current = event.target === event.currentTarget
  }

  // Selecting text and releasing outside also clicks the dialog, hence the press check.
  function handleClick(event) {
    if (event.target === event.currentTarget && pressStartedOnBackdrop.current) {
      closeModal()
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={hasValue(name) ? 'show-modal-title' : undefined}
      aria-label={hasValue(name) ? undefined : 'Show details'}
      onCancel={closeModal}
      onClose={onClose}
      onPointerDown={handlePointerDown}
      onClick={handleClick}
      className="m-auto max-h-none w-[calc(100%-2rem)] max-w-xl rounded-lg bg-surface text-primary shadow-card backdrop:bg-backdrop"
    >
      <div className="max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-lg border border-subtle p-6">
        <div className="flex items-start gap-4">
          {hasValue(name) && (
            <h2 id="show-modal-title" className="min-w-0 text-2xl font-bold break-words">
              {name}
            </h2>
          )}
          <button
            type="button"
            onClick={closeModal}
            aria-label="Close"
            className="ml-auto shrink-0 cursor-pointer rounded-lg border border-subtle bg-surface p-2 text-primary hover:bg-surface-hover"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              className="size-5"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        {hasDetails && (
          <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2">
            {hasValue(type) && <Field label="Type">{type}</Field>}
            {genres.length > 0 && <Field label="Genres">{genres.join(', ')}</Field>}
            {hasValue(rating) && (
              <Field label="Rating">
                <span aria-hidden="true" className="text-rating">
                  ★
                </span>{' '}
                {rating}
              </Field>
            )}
            {hasValue(premiered) && (
              <Field label="Premiered">{premiered}</Field>
            )}
          </dl>
        )}

        {paragraphs.length > 0 && (
          <div className="mt-4 space-y-3 break-words text-secondary">
            {paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        )}
      </div>
    </dialog>
  )
}
