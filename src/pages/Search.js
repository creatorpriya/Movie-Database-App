import {useEffect, useState} from 'react'
import {useParams} from 'react-router-dom'

import {searchMovies} from '../api'
import MovieCard from '../components/MovieCard'

const Search = () => {
  const {query} = useParams()

  const [movies, setMovies] = useState([])

  useEffect(() => {
    const fetchSearchResults = async () => {
      try {
        const data = await searchMovies(query)
        setMovies(data.results || [])
      } catch (error) {
        setMovies([])
      }
    }

    fetchSearchResults()
  }, [query])

  return (
    <div className="grid">
      {movies.map(movie => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  )
}

export default Search
