import React from 'react'
import { 
  Home, 
  Search, 
  Library, 
  Plus, 
  Heart, 
  Mic, 
  FileText, 
  Clock, 
  Star 
} from 'lucide-react'

const Sidebar = ({ activeView, setActiveView }) => {
  const navItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'search', icon: Search, label: 'Search' },
    { id: 'library', icon: Library, label: 'Your Library' }
  ]

  const libraryItems = [
    { id: 'create', icon: Plus, label: 'Create Presentation' },
    { id: 'recent', icon: Clock, label: 'Recently Generated' },
    { id: 'favorites', icon: Heart, label: 'Liked Presentations' },
    { id: 'recordings', icon: Mic, label: 'Voice Recordings' }
  ]

  return (
    <div className="spotify-sidebar">
      <div className="spotify-logo">
        <FileText size={32} />
        <span>VoiceSlides</span>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-section">
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.id}
                className={`nav-item ${activeView === item.id ? 'active' : ''}`}
                onClick={() => setActiveView(item.id)}
              >
                <Icon size={24} />
                <span>{item.label}</span>
              </div>
            )
          })}
        </div>

        <div className="nav-divider"></div>

        <div className="nav-section">
          {libraryItems.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.id}
                className={`nav-item ${activeView === item.id ? 'active' : ''}`}
                onClick={() => setActiveView(item.id)}
              >
                <Icon size={24} />
                <span>{item.label}</span>
              </div>
            )
          })}
        </div>

        <div className="nav-divider"></div>

        <div className="nav-section">
          <div className="nav-item">
            <Star size={24} />
            <span>Featured</span>
          </div>
        </div>
      </nav>
    </div>
  )
}

export default Sidebar
