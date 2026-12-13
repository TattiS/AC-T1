const SHOWS_URL = 'https://api.tvmaze.com/shows?page=0'
const SHOWS_COUNT = 16

// The API cannot sort, so the top is picked from its first page (up to 250 shows).
export async function fetchTopShows(signal) {
  const response = await fetch(SHOWS_URL, { signal })
  if (!response.ok) {
    throw new Error(`TVmaze responded with status ${response.status}`)
  }

  const shows = await response.json()
  return shows
    .filter((show) => show.image?.medium && show.genres.length > 0 && show.premiered)
    .sort((a, b) => (b.rating.average ?? 0) - (a.rating.average ?? 0))
    .slice(0, SHOWS_COUNT)
}
