import {useParams} from 'react-router-dom'
import {useEffect, useState} from 'react'
import {getMovieDetails, getMovieCast, IMAGE_URL} from '../api'

export default function MovieDetails() {
  const {id} = useParams()

  const [movie, setMovie] = useState(null)
  const [cast, setCast] = useState([])

  useEffect(() => {
    getMovieDetails(id).then(res => setMovie(res.data))

    getMovieCast(id).then(res => setCast(res.data.cast))
  }, [id])

  if (!movie) return <h2>Loading...</h2>

  return (
    <div>
      <img src={IMAGE_URL + movie.poster_path} alt={movie.title} />

      <h1>{movie.title}</h1>

      <p>{movie.overview}</p>

      <p>⭐ {movie.vote_average}</p>

      <p>{movie.release_date}</p>

      <h2>Cast</h2>

      <div className="grid">
        {cast.slice(0, 12).map(actor => (
          <div key={actor.id}>
            <img src={IMAGE_URL + actor.profile_path} alt={actor.name} />

            <h4>{actor.original_name}</h4>

            <p>{actor.character}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
