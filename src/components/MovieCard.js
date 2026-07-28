import {Link} from 'react-router-dom'
import {IMAGE_URL} from '../api'

export default function MovieCard({movie}) {
  return (
    <div className="card">
      <img src={IMAGE_URL + movie.poster_path} alt={movie.title} />

      <h3>{movie.title}</h3>

      <p>⭐ {movie.vote_average}</p>

      <Link to={`/movie/${movie.id}`}>
        <button>View Details</button>
      </Link>
    </div>
  )
}
