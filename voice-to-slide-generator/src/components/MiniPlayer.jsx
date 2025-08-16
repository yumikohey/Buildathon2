import React, { useState, useRef, useEffect } from 'react'
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Volume2, 
  VolumeX,
  FileText,
  Heart
} from 'lucide-react'

const MiniPlayer = ({ 
  currentPresentation, 
  isPlaying, 
  onPlayPause, 
  onNext, 
  onPrevious,
  currentTime = 0,
  duration = 0,
  onSeek,
  volume = 70,
  onVolumeChange
}) => {
  const [isMuted, setIsMuted] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const progressRef = useRef(null)
  const volumeRef = useRef(null)

  const formatTime = (seconds) => {
    if (!seconds || isNaN(seconds)) return '0:00'
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const handleProgressClick = (e) => {
    if (!progressRef.current || !duration) return
    
    const rect = progressRef.current.getBoundingClientRect()
    const clickX = e.clientX - rect.left
    const percentage = clickX / rect.width
    const newTime = percentage * duration
    
    if (onSeek) {
      onSeek(newTime)
    }
  }

  const handleVolumeClick = (e) => {
    if (!volumeRef.current) return
    
    const rect = volumeRef.current.getBoundingClientRect()
    const clickX = e.clientX - rect.left
    const percentage = Math.max(0, Math.min(1, clickX / rect.width))
    const newVolume = percentage * 100
    
    if (onVolumeChange) {
      onVolumeChange(newVolume)
    }
    setIsMuted(newVolume === 0)
  }

  const toggleMute = () => {
    if (isMuted) {
      if (onVolumeChange) {
        onVolumeChange(volume || 70)
      }
      setIsMuted(false)
    } else {
      if (onVolumeChange) {
        onVolumeChange(0)
      }
      setIsMuted(true)
    }
  }

  const progressPercentage = duration > 0 ? (currentTime / duration) * 100 : 0
  const volumePercentage = isMuted ? 0 : volume

  if (!currentPresentation) {
    return (
      <div className="spotify-player">
        <div className="player-left">
          <div style={{ 
            color: 'var(--spotify-text-secondary)', 
            fontSize: '14px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <FileText size={16} />
            <span>No presentation selected</span>
          </div>
        </div>
        <div className="player-center"></div>
        <div className="player-right"></div>
      </div>
    )
  }

  return (
    <div className="spotify-player">
      {/* Left Section - Current Track Info */}
      <div className="player-left">
        <div style={{
          width: '56px',
          height: '56px',
          background: 'linear-gradient(135deg, #1db954, #1ed760)',
          borderRadius: '4px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <FileText size={24} color="rgba(255, 255, 255, 0.9)" />
        </div>
        
        <div className="player-track-info">
          <div className="player-track-name">
            {currentPresentation.title || 'Untitled Presentation'}
          </div>
          <div className="player-artist-name">
            {currentPresentation.slideCount || 0} slides
          </div>
        </div>
        
        <button 
          className="player-button"
          style={{ marginLeft: '16px' }}
          onClick={() => {/* Handle like functionality */}}
        >
          <Heart size={16} />
        </button>
      </div>

      {/* Center Section - Controls and Progress */}
      <div className="player-center">
        <div className="player-controls">
          <button className="player-button" onClick={onPrevious}>
            <SkipBack size={16} />
          </button>
          
          <button 
            className="player-button play-pause" 
            onClick={onPlayPause}
          >
            {isPlaying ? <Pause size={16} /> : <Play size={16} />}
          </button>
          
          <button className="player-button" onClick={onNext}>
            <SkipForward size={16} />
          </button>
        </div>

        <div className="player-progress">
          <span className="progress-time">
            {formatTime(currentTime)}
          </span>
          
          <div 
            className="progress-bar" 
            ref={progressRef}
            onClick={handleProgressClick}
          >
            <div 
              className="progress-fill" 
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
          
          <span className="progress-time">
            {formatTime(duration)}
          </span>
        </div>
      </div>

      {/* Right Section - Volume and Additional Controls */}
      <div className="player-right">
        <div className="volume-control">
          <button className="player-button" onClick={toggleMute}>
            {isMuted || volumePercentage === 0 ? (
              <VolumeX size={16} />
            ) : (
              <Volume2 size={16} />
            )}
          </button>
          
          <div 
            className="volume-bar" 
            ref={volumeRef}
            onClick={handleVolumeClick}
          >
            <div 
              className="volume-fill" 
              style={{ width: `${volumePercentage}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default MiniPlayer
