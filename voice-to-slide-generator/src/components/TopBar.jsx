import React, { useState } from 'react'
import { ChevronLeft, ChevronRight, Search, User } from 'lucide-react'

const TopBar = ({ onSearch, canGoBack, canGoForward, onBack, onForward }) => {
  const [searchQuery, setSearchQuery] = useState('')

  const handleSearchChange = (e) => {
    const query = e.target.value
    setSearchQuery(query)
    if (onSearch) {
      onSearch(query)
    }
  }

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    if (onSearch) {
      onSearch(searchQuery)
    }
  }

  return (
    <div className="spotify-topbar">
      <div className="topbar-nav">
        <button 
          className="nav-button" 
          onClick={onBack}
          disabled={!canGoBack}
        >
          <ChevronLeft size={16} />
        </button>
        <button 
          className="nav-button" 
          onClick={onForward}
          disabled={!canGoForward}
        >
          <ChevronRight size={16} />
        </button>
      </div>

      <div className="search-container">
        <form onSubmit={handleSearchSubmit}>
          <input
            type="text"
            className="search-input"
            placeholder="Search for presentations..."
            value={searchQuery}
            onChange={handleSearchChange}
          />
          <Search className="search-icon" size={16} />
        </form>
      </div>

      <div className="user-profile">
        <div className="user-avatar">
          <User size={16} />
        </div>
        <span style={{ color: 'var(--spotify-text-primary)', fontSize: '14px', fontWeight: 'bold' }}>
          User
        </span>
      </div>
    </div>
  )
}

export default TopBar
