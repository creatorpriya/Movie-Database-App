import {useState} from 'react'
import {Link, withRouter} from 'react-router-dom'

const Navbar = props => {
  const {history} = props

  const [search, setSearch] = useState('')

  const onSearch = () => {
    const trimmedSearch = search.trim()

    if (trimmedSearch !== '') {
      history.push(`/search/${trimmedSearch}`)
      setSearch('')
    }
  }

  const onKeyDown = event => {
    if (event.key === 'Enter') {
      onSearch()
    }
  }

  return (
    <nav>
      <h1>movieDB</h1>

      <div>
        <Link to="/">
          <h3>Popular</h3>
        </Link>

        <Link to="/top-rated">
          <h3>Top Rated</h3>
        </Link>

        <Link to="/upcoming">
          <h3>Upcoming</h3>
        </Link>
      </div>

      <div>
        <input
          type="text"
          placeholder="Search"
          value={search}
          onChange={event => setSearch(event.target.value)}
          onKeyDown={onKeyDown}
        />

        <button type="button" onClick={onSearch}>
          Search
        </button>
      </div>
    </nav>
  )
}

export default withRouter(Navbar)
