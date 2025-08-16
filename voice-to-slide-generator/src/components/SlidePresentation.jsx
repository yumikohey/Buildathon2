import React, { useState, useEffect, useCallback, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  ChevronLeft, 
  ChevronRight, 
  Play, 
  Pause, 
  Maximize, 
  Minimize, 
  Eye, 
  EyeOff,
  Grid3X3,
  SkipBack,
  SkipForward
} from 'lucide-react'
import { PrismicRichText } from '@prismicio/react'
import '../styles/SlidePresentation.css'

/**
 * Production-ready SlidePresentation component with Spotify theme integration
 * Features: Keyboard navigation, accessibility, animations, responsive design
 */
const SlidePresentation = ({ 
  slides = [], 
  onSlideChange,
  autoPlay = false,
  autoPlayInterval = 5000,
  showThumbnails = true,
  showSpeakerNotes = true,
  className = ''
}) => {
  // State management
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [showNotes, setShowNotes] = useState(showSpeakerNotes)
  const [showThumbnailGrid, setShowThumbnailGrid] = useState(false)
  const [isPlaying, setIsPlaying] = useState(autoPlay)
  const [isLoading, setIsLoading] = useState(false)

  // Memoized values
  const currentSlide = useMemo(() => slides[currentSlideIndex], [slides, currentSlideIndex])
  const hasSlides = slides && slides.length > 0
  const isFirstSlide = currentSlideIndex === 0
  const isLastSlide = currentSlideIndex === slides.length - 1

  // Navigation functions
  const goToSlide = useCallback((index) => {
    if (index >= 0 && index < slides.length) {
      setCurrentSlideIndex(index)
      onSlideChange?.(index, slides[index])
    }
  }, [slides, onSlideChange])

  const nextSlide = useCallback(() => {
    if (!isLastSlide) {
      goToSlide(currentSlideIndex + 1)
    }
  }, [currentSlideIndex, isLastSlide, goToSlide])

  const prevSlide = useCallback(() => {
    if (!isFirstSlide) {
      goToSlide(currentSlideIndex - 1)
    }
  }, [currentSlideIndex, isFirstSlide, goToSlide])

  const toggleFullscreen = useCallback(() => {
    setIsFullscreen(prev => !prev)
  }, [])

  const toggleNotes = useCallback(() => {
    setShowNotes(prev => !prev)
  }, [])

  const toggleThumbnailGrid = useCallback(() => {
    setShowThumbnailGrid(prev => !prev)
  }, [])

  const toggleAutoPlay = useCallback(() => {
    setIsPlaying(prev => !prev)
  }, [])

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (event) => {
      switch (event.key) {
        case 'ArrowRight':
        case ' ':
          event.preventDefault()
          nextSlide()
          break
        case 'ArrowLeft':
          event.preventDefault()
          prevSlide()
          break
        case 'Home':
          event.preventDefault()
          goToSlide(0)
          break
        case 'End':
          event.preventDefault()
          goToSlide(slides.length - 1)
          break
        case 'Escape':
          if (isFullscreen) {
            setIsFullscreen(false)
          }
          if (showThumbnailGrid) {
            setShowThumbnailGrid(false)
          }
          break
        case 'f':
        case 'F':
          if (event.ctrlKey || event.metaKey) {
            event.preventDefault()
            toggleFullscreen()
          }
          break
        case 'g':
        case 'G':
          event.preventDefault()
          toggleThumbnailGrid()
          break
        case 'n':
        case 'N':
          event.preventDefault()
          toggleNotes()
          break
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [nextSlide, prevSlide, goToSlide, slides.length, isFullscreen, showThumbnailGrid, toggleFullscreen, toggleThumbnailGrid, toggleNotes])

  // Auto-play functionality
  useEffect(() => {
    if (!isPlaying || isLastSlide) return

    const interval = setInterval(() => {
      nextSlide()
    }, autoPlayInterval)

    return () => clearInterval(interval)
  }, [isPlaying, isLastSlide, nextSlide, autoPlayInterval])

  // Rich text serializer for Prismic content
  const richTextComponents = {
    paragraph: ({ children }) => (
      <p className="slide-paragraph">{children}</p>
    ),
    heading1: ({ children }) => (
      <h1 className="slide-heading-1">{children}</h1>
    ),
    heading2: ({ children }) => (
      <h2 className="slide-heading-2">{children}</h2>
    ),
    heading3: ({ children }) => (
      <h3 className="slide-heading-3">{children}</h3>
    ),
    list: ({ children }) => (
      <ul className="slide-list">{children}</ul>
    ),
    listItem: ({ children }) => (
      <li className="slide-list-item">{children}</li>
    ),
    strong: ({ children }) => (
      <strong className="slide-strong">{children}</strong>
    ),
    em: ({ children }) => (
      <em className="slide-emphasis">{children}</em>
    )
  }

  // Format content for display
  const formatContent = (content) => {
    if (!content) return null

    // If content is a Prismic rich text field
    if (Array.isArray(content) && content[0]?.type) {
      return <PrismicRichText field={content} components={richTextComponents} />
    }

    // If content is plain text with bullet points
    if (typeof content === 'string') {
      return content.split('\n').map((line, index) => {
        const trimmedLine = line.trim()
        if (!trimmedLine) return null

        if (trimmedLine.startsWith('•')) {
          return (
            <li key={index} className="slide-bullet-item">
              {trimmedLine.substring(1).trim()}
            </li>
          )
        }
        
        return (
          <p key={index} className="slide-paragraph">
            {trimmedLine}
          </p>
        )
      }).filter(Boolean)
    }

    return content
  }

  // Get slide type styling
  const getSlideTypeClass = (slideType) => {
    switch (slideType) {
      case 'title':
        return 'slide-title-type'
      case 'conclusion':
        return 'slide-conclusion-type'
      case 'section':
        return 'slide-section-type'
      default:
        return 'slide-content-type'
    }
  }

  // Loading state
  if (isLoading) {
    return (
      <div className="slide-presentation-loading">
        <div className="loading-skeleton slide-skeleton" />
        <div className="loading-skeleton controls-skeleton" />
      </div>
    )
  }

  // Empty state
  if (!hasSlides) {
    return (
      <div className="slide-presentation-empty">
        <div className="empty-state">
          <Grid3X3 size={48} className="empty-icon" />
          <h3 className="empty-title">No slides to display</h3>
          <p className="empty-description">
            Create your first presentation to get started
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className={`slide-presentation ${isFullscreen ? 'fullscreen' : ''} ${className}`}>
      {/* Main Controls */}
      <div className="slide-controls">
        <div className="controls-left">
          <button 
            className="control-button"
            onClick={prevSlide}
            disabled={isFirstSlide}
            aria-label="Previous slide"
            title="Previous slide (←)"
          >
            <ChevronLeft size={20} />
          </button>
          
          <div className="slide-counter">
            <span className="current-slide">{currentSlideIndex + 1}</span>
            <span className="slide-separator">/</span>
            <span className="total-slides">{slides.length}</span>
          </div>
          
          <button 
            className="control-button"
            onClick={nextSlide}
            disabled={isLastSlide}
            aria-label="Next slide"
            title="Next slide (→)"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        <div className="controls-center">
          <button
            className="control-button"
            onClick={() => goToSlide(0)}
            disabled={isFirstSlide}
            aria-label="First slide"
            title="First slide (Home)"
          >
            <SkipBack size={20} />
          </button>

          <button
            className="control-button play-pause"
            onClick={toggleAutoPlay}
            aria-label={isPlaying ? 'Pause presentation' : 'Play presentation'}
            title={isPlaying ? 'Pause auto-play' : 'Start auto-play'}
          >
            {isPlaying ? <Pause size={20} /> : <Play size={20} />}
          </button>

          <button
            className="control-button"
            onClick={() => goToSlide(slides.length - 1)}
            disabled={isLastSlide}
            aria-label="Last slide"
            title="Last slide (End)"
          >
            <SkipForward size={20} />
          </button>
        </div>

        <div className="controls-right">
          <button
            className="control-button"
            onClick={toggleThumbnailGrid}
            aria-label="Toggle slide grid"
            title="Show slide grid (G)"
          >
            <Grid3X3 size={20} />
          </button>

          <button
            className="control-button"
            onClick={toggleNotes}
            aria-label="Toggle speaker notes"
            title="Toggle speaker notes (N)"
          >
            {showNotes ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>

          <button
            className="control-button"
            onClick={toggleFullscreen}
            aria-label="Toggle fullscreen"
            title="Toggle fullscreen (Ctrl+F)"
          >
            {isFullscreen ? <Minimize size={20} /> : <Maximize size={20} />}
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="slide-progress">
        <div 
          className="progress-fill"
          style={{ width: `${((currentSlideIndex + 1) / slides.length) * 100}%` }}
        />
      </div>

      {/* Thumbnail Grid Overlay */}
      <AnimatePresence>
        {showThumbnailGrid && (
          <motion.div
            className="thumbnail-grid-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowThumbnailGrid(false)}
          >
            <motion.div
              className="thumbnail-grid"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              {slides.map((slide, index) => (
                <motion.button
                  key={slide.id || index}
                  className={`thumbnail-card ${index === currentSlideIndex ? 'active' : ''}`}
                  onClick={() => {
                    goToSlide(index)
                    setShowThumbnailGrid(false)
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div className={`thumbnail-content ${getSlideTypeClass(slide.type)}`}>
                    <h4 className="thumbnail-title">
                      {slide.title?.length > 30 
                        ? `${slide.title.substring(0, 30)}...` 
                        : slide.title
                      }
                    </h4>
                    <div className="thumbnail-index">{index + 1}</div>
                  </div>
                </motion.button>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Slide Display */}
      <div className="slide-container">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlideIndex}
            className={`slide ${getSlideTypeClass(currentSlide.type)}`}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            <div className="slide-header">
              <h1 className="slide-title">
                {currentSlide.title}
              </h1>
            </div>
            
            <div className="slide-content">
              {currentSlide.content?.includes('•') ? (
                <ul className="slide-bullet-list">
                  {formatContent(currentSlide.content)}
                </ul>
              ) : (
                <div className="slide-text-content">
                  {formatContent(currentSlide.content)}
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Speaker Notes */}
      <AnimatePresence>
        {showNotes && currentSlide.speakerNotes && (
          <motion.div
            className="speaker-notes"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="notes-header">
              <h4 className="notes-title">Speaker Notes</h4>
              <button
                className="notes-close"
                onClick={toggleNotes}
                aria-label="Close speaker notes"
              >
                <EyeOff size={16} />
              </button>
            </div>
            <div className="notes-content">
              {formatContent(currentSlide.speakerNotes)}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Slide Thumbnails (Bottom) */}
      {showThumbnails && !isFullscreen && (
        <div className="slide-thumbnails">
          <div className="thumbnails-container">
            {slides.map((slide, index) => (
              <button
                key={slide.id || index}
                className={`thumbnail-button ${index === currentSlideIndex ? 'active' : ''}`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to slide ${index + 1}: ${slide.title}`}
              >
                <div className={`thumbnail-preview ${getSlideTypeClass(slide.type)}`}>
                  <span className="thumbnail-number">{index + 1}</span>
                </div>
                <span className="thumbnail-label">
                  {slide.title?.length > 12 
                    ? `${slide.title.substring(0, 12)}...` 
                    : slide.title
                  }
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default SlidePresentation
