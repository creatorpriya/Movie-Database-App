const API_KEY = 'd20aed570ab90cba2af92f6bd27d4412'
const BASE_URL = 'https://api.themoviedb.org/3'

export const IMAGE_URL = 'https://image.tmdb.org/t/p/w500'

export const getMovies = async (type, page = 1) => {
  const response = await fetch(
    `${BASE_URL}/movie/${type}?api_key=${API_KEY}&language=en-US&page=${page}`,
  )
  return response.json()
}

export const getMovieDetails = async id => {
  const response = await fetch(
    `${BASE_URL}/movie/${id}?api_key=${API_KEY}&language=en-US`,
  )
  return response.json()
}

export const getMovieCast = async id => {
  const response = await fetch(
    `${BASE_URL}/movie/${id}/credits?api_key=${API_KEY}&language=en-US`,
  )
  return response.json()
}

export const searchMovies = async (query, page = 1) => {
  const response = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&language=en-US&query=${query}&page=${page}`,
  )
  return response.json()
}
