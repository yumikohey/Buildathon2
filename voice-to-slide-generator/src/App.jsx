import React, { useState } from 'react'
import Sidebar from './components/Sidebar'
import TopBar from './components/TopBar'
import HomeView from './components/HomeView'
import CreateView from './components/CreateView'
import MiniPlayer from './components/MiniPlayer'
import './styles/spotify.css'

function App() {
  const [activeView, setActiveView] = useState('home')
  const [presentations, setPresentations] = useState([])
  const [currentPresentation, setCurrentPresentation] = useState(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [history, setHistory] = useState(['home'])
  const [historyIndex, setHistoryIndex] = useState(0)

  // Navigation handlers
  const handleViewChange = (view) => {
    if (view !== activeView) {
      const newHistory = history.slice(0, historyIndex + 1)
      newHistory.push(view)
      setHistory(newHistory)
      setHistoryIndex(newHistory.length - 1)
      setActiveView(view)
    }
  }

  const handleBack = () => {
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1
      setHistoryIndex(newIndex)
      setActiveView(history[newIndex])
    }
  }

  const handleForward = () => {
    if (historyIndex < history.length - 1) {
      const newIndex = historyIndex + 1
      setHistoryIndex(newIndex)
      setActiveView(history[newIndex])
    }
  }

  // Presentation handlers
  const handlePlayPresentation = (presentation) => {
    setCurrentPresentation(presentation)
    setIsPlaying(true)
  }

  const handleCardClick = (presentation) => {
    // Navigate to presentation detail view
    console.log('Opening presentation:', presentation)
  }

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying)
  }

  const handleSearch = (query) => {
    setSearchQuery(query)
    // Implement search functionality
  }

  // Sample presentations data - in real app this would come from Prismic
  const samplePresentations = [
    {
      id: '1',
      title: 'Marketing Strategy 2024',
      description: 'Comprehensive marketing plan for the upcoming year',
      slideCount: 15,
      duration: 180,
      createdAt: new Date(Date.now() - 86400000).toISOString() // Yesterday
    },
    {
      id: '2',
      title: 'Product Launch Presentation',
      description: 'Introducing our new product line',
      slideCount: 12,
      duration: 150,
      createdAt: new Date(Date.now() - 172800000).toISOString() // 2 days ago
    },
    {
      id: '3',
      title: 'Quarterly Review',
      description: 'Q3 performance analysis and insights',
      slideCount: 20,
      duration: 240,
      createdAt: new Date(Date.now() - 259200000).toISOString() // 3 days ago
    }
  ]

  const renderContent = () => {
    switch (activeView) {
      case 'home':
        return (
          <HomeView 
            presentations={samplePresentations}
            onPlayPresentation={handlePlayPresentation}
            onCardClick={handleCardClick}
          />
        )
      case 'create':
        return <CreateView />
      case 'search':
        return (
          <div className="spotify-content">
            <div className="content-header">
              <h1 className="content-title">Search</h1>
              <p className="content-subtitle">Find your presentations</p>
            </div>
            {searchQuery ? (
              <p style={{ color: 'var(--spotify-text-secondary)' }}>
                Searching for: "{searchQuery}"
              </p>
            ) : (
              <p style={{ color: 'var(--spotify-text-secondary)' }}>
                Start typing to search your presentations...
              </p>
            )}
          </div>
        )
      case 'library':
        return (
          <div className="spotify-content">
            <div className="content-header">
              <h1 className="content-title">Your Library</h1>
              <p className="content-subtitle">All your presentations in one place</p>
            </div>
            <div className="cards-grid">
              {samplePresentations.map((presentation, index) => (
                <div key={presentation.id} className="presentation-card">
                  <div className="card-image">
                    <span style={{ fontSize: '24px' }}>📊</span>
                  </div>
                  <h3 className="card-title">{presentation.title}</h3>
                  <p className="card-description">{presentation.description}</p>
                </div>
              ))}
            </div>
          </div>
        )
      default:
        return (
          <HomeView 
            presentations={samplePresentations}
            onPlayPresentation={handlePlayPresentation}
            onCardClick={handleCardClick}
          />
        )
    }
  }

  return (
    <div className="spotify-app">
      <Sidebar 
        activeView={activeView} 
        setActiveView={handleViewChange}
      />
      
      <div className="spotify-main">
        <TopBar 
          onSearch={handleSearch}
          canGoBack={historyIndex > 0}
          canGoForward={historyIndex < history.length - 1}
          onBack={handleBack}
          onForward={handleForward}
        />
        
        {renderContent()}
      </div>
      
      <MiniPlayer 
        currentPresentation={currentPresentation}
        isPlaying={isPlaying}
        onPlayPause={handlePlayPause}
        onNext={() => console.log('Next')}
        onPrevious={() => console.log('Previous')}
        currentTime={45}
        duration={180}
        onSeek={(time) => console.log('Seek to:', time)}
        volume={70}
        onVolumeChange={(volume) => console.log('Volume:', volume)}
      />
    </div>
  )
}

export default App
