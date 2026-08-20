import { useState } from 'react'
import { FiSearch } from 'react-icons/fi'

function SearchBar({ onSearch }) {
  const [query, setQuery] = useState('')
  
  // Search handler
  const handleSubmit = (e) => {
    e.preventDefault()
    if (query.trim()) {
      onSearch(query.trim())
      setQuery('')
    }
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Search city..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button type="submit" aria-label="Search">
        <FiSearch size={20} />
      </button>
    </form>
  )
}

export default SearchBar