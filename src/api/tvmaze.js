const API_URL = 'https://api.tvmaze.com'
const SHOWS_COUNT = 16

async function fetchJson(url, signal) {
  const response = await fetch(url, { signal })
  if (!response.ok) {
    throw new Error(`TVmaze responded with status ${response.status}`)
  }
  return response.json()
}

// The API cannot sort, so the top is picked from its first page (up to 250 shows).
export async function fetchTopShows(signal) {
  const shows = await fetchJson(`${API_URL}/shows?page=0`, signal)
  return shows
    .filter((show) => show.image?.medium && show.genres.length > 0 && show.premiered)
    .sort((a, b) => (b.rating.average ?? 0) - (a.rating.average ?? 0))
    .slice(0, SHOWS_COUNT)
}

// Evens out spelling variants, so "spider man" matches "Spider-Man" and "pokemon" matches "Pokémon".
function normalizeTitle(text) {
  return text
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/[\u2018\u2019\u02BC\u0060\u00B4]/g, "'")
    .replace(/[\p{Pd}\s]+/gu, ' ')
    .toLowerCase()
}

// The API search is fuzzy ("grils" finds "Girls"), so only real title matches are kept.
export async function searchShows(query, signal) {
  const results = await fetchJson(
    `${API_URL}/search/shows?q=${encodeURIComponent(query)}`,
    signal,
  )
  const needle = normalizeTitle(query)
  return results
    .map((result) => result.show)
    .filter((show) => normalizeTitle(show.name).includes(needle))
}
