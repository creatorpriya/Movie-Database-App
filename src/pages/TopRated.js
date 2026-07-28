import {useEffect, useState} from 'react'

import {getMovies} from '../api'
import MovieCard from '../components/MovieCard'

const TopRated = () => {
  const [movies, setMovies] = useState([])
  const [page, setPage] = useState(1)

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const data = await getMovies('top_rated', page)
        setMovies(data.results || [])
      } catch (error) {
        setMovies([])
      }
    }

    fetchMovies()
  }, [page])

  const onPrev = () => {
    if (page > 1) {
      setPage(prevPage => prevPage - 1)
    }
  }

  const onNext = () => {
    setPage(prevPage => prevPage + 1)
  }

  return (
    <>
      <div className="grid">
        {movies.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>

      <div className="pagination">
        <button type="button" onClick={onPrev}>
          Prev
        </button>

        <p>{page}</p>

        <button type="button" onClick={onNext}>
          Next
        </button>
      </div>
    </>
  )
}

export default TopRated