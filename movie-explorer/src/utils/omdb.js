// src/utils/omdb.js
const API_KEY = import.meta.env.VITE_OMDB_API_KEY
const BASE_URL = import.meta.env.VITE_OMDB_BASE_URL

// Search movies
export async function searchMovies(query) {
  try {
    const res = await fetch(
      `${BASE_URL}?apikey=${API_KEY}&s=${encodeURIComponent(query)}`
    )

    if (!res.ok) throw new Error("Failed to fetch movies")

    const data = await res.json()

    if (data.Response === "False") {
      return []
    }

    return data.Search || []
  } catch (err) {
    console.error("searchMovies error:", err)
    return []
  }
}

// Get movie details
export async function getMovieDetails(movieId) {
  try {
    const res = await fetch(
      `${BASE_URL}?apikey=${API_KEY}&i=${movieId}&plot=full`
    )

    if (!res.ok) throw new Error("Failed to fetch movie details")

    const data = await res.json()

    if (data.Response === "False") {
      throw new Error(data.Error || "Movie not found")
    }

    return data
  } catch (err) {
    console.error("getMovieDetails error:", err)
    throw err
  }
}
