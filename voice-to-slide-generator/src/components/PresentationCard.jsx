import React from 'react'
import { Play, Clock, FileText } from 'lucide-react'

const PresentationCard = ({ 
  presentation, 
  onPlay, 
  onCardClick,
  gradient = 'linear-gradient(135deg, #1db954, #1ed760, #11a84a)'
}) => {
  const handlePlayClick = (e) => {
    e.stopPropagation()
    if (onPlay) {
      onPlay(presentation)
    }
  }

  const handleCardClick = () => {
    if (onCardClick) {
      onCardClick(presentation)
    }
  }

  const formatDuration = (seconds) => {
    if (!seconds) return '0:00'
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const formatDate = (dateString) => {
    if (!dateString) return 'Recently'
    const date = new Date(dateString)
    const now = new Date()
    const diffTime = Math.abs(now - date)
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    
    if (diffDays === 1) return 'Yesterday'
    if (diffDays < 7) return `${diffDays} days ago`
    if (diffDays < 30) return `${Math.ceil(diffDays / 7)} weeks ago`
    return date.toLocaleDateString()
  }

  return (
    <div className="presentation-card fade-in" onClick={handleCardClick}>
      <div className="card-image" style={{ background: gradient }}>
        <FileText size={48} color="rgba(255, 255, 255, 0.8)" />
        <button className="card-play-button" onClick={handlePlayClick}>
          <Play size={20} fill="currentColor" />
        </button>
      </div>
      
      <div className="card-content">
        <h3 className="card-title" title={presentation.title}>
          {presentation.title || 'Untitled Presentation'}
        </h3>
        
        <p className="card-description">
          {presentation.description || `${presentation.slideCount || 0} slides • ${formatDate(presentation.createdAt)}`}
        </p>
        
        {presentation.duration && (
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '4px', 
            marginTop: '8px',
            color: 'var(--spotify-text-muted)',
            fontSize: '12px'
          }}>
            <Clock size={12} />
            <span>{formatDuration(presentation.duration)}</span>
          </div>
        )}
      </div>
    </div>
  )
}

export default PresentationCard
