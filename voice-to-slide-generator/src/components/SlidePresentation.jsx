import React, { useState } from 'react'

const SlidePresentation = ({ slides }) => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0)
  const [showSpeakerNotes, setShowSpeakerNotes] = useState(true)

  if (!slides || slides.length === 0) {
    return <div>No slides to display</div>
  }

  const currentSlide = slides[currentSlideIndex]

  const nextSlide = () => {
    if (currentSlideIndex < slides.length - 1) {
      setCurrentSlideIndex(currentSlideIndex + 1)
    }
  }

  const prevSlide = () => {
    if (currentSlideIndex > 0) {
      setCurrentSlideIndex(currentSlideIndex - 1)
    }
  }

  const goToSlide = (index) => {
    setCurrentSlideIndex(index)
  }

  const formatContent = (content) => {
    if (!content) return ''
    
    // Split by newlines and render as separate elements
    return content.split('\n').map((line, index) => {
      if (line.trim().startsWith('•')) {
        return (
          <li key={index} style={{ marginBottom: '8px' }}>
            {line.trim().substring(1).trim()}
          </li>
        )
      } else if (line.trim()) {
        return (
          <p key={index} style={{ marginBottom: '12px' }}>
            {line.trim()}
          </p>
        )
      }
      return null
    }).filter(Boolean)
  }

  const getSlideStyle = (slideType) => {
    const baseStyle = {
      background: 'white',
      border: '1px solid #ddd',
      borderRadius: '8px',
      padding: '40px',
      minHeight: '500px',
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: slideType === 'title' ? 'center' : 'flex-start'
    }

    if (slideType === 'title') {
      return {
        ...baseStyle,
        textAlign: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        border: 'none'
      }
    }

    if (slideType === 'conclusion') {
      return {
        ...baseStyle,
        textAlign: 'center',
        background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        color: 'white',
        border: 'none'
      }
    }

    return baseStyle
  }

  return (
    <div className="slides-container">
      {/* Slide Navigation */}
      <div className="slide-navigation">
        <button 
          className="button" 
          onClick={prevSlide}
          disabled={currentSlideIndex === 0}
        >
          ← Previous
        </button>
        
        <div className="slide-counter">
          Slide {currentSlideIndex + 1} of {slides.length}
        </div>
        
        <button 
          className="button" 
          onClick={nextSlide}
          disabled={currentSlideIndex === slides.length - 1}
        >
          Next →
        </button>
      </div>

      {/* Slide Thumbnails */}
      <div style={{ 
        display: 'flex', 
        gap: '10px', 
        marginBottom: '20px', 
        overflowX: 'auto',
        padding: '10px 0'
      }}>
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            onClick={() => goToSlide(index)}
            style={{
              minWidth: '80px',
              height: '60px',
              border: index === currentSlideIndex ? '3px solid #667eea' : '1px solid #ddd',
              borderRadius: '4px',
              background: index === currentSlideIndex ? '#f0f8ff' : 'white',
              cursor: 'pointer',
              fontSize: '12px',
              padding: '5px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center'
            }}
          >
            {slide.title.length > 15 ? slide.title.substring(0, 15) + '...' : slide.title}
          </button>
        ))}
      </div>

      {/* Current Slide */}
      <div className="slide" style={getSlideStyle(currentSlide.type)}>
        <h2 style={{ 
          fontSize: currentSlide.type === 'title' ? '2.5rem' : '2rem',
          marginBottom: '30px',
          color: currentSlide.type === 'title' || currentSlide.type === 'conclusion' ? 'white' : '#333'
        }}>
          {currentSlide.title}
        </h2>
        
        <div className="slide-content" style={{
          fontSize: '1.2rem',
          lineHeight: '1.8',
          color: currentSlide.type === 'title' || currentSlide.type === 'conclusion' ? 'white' : '#444'
        }}>
          {currentSlide.content.includes('•') ? (
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {formatContent(currentSlide.content)}
            </ul>
          ) : (
            <div>
              {formatContent(currentSlide.content)}
            </div>
          )}
        </div>
      </div>

      {/* Speaker Notes Toggle */}
      <div style={{ marginTop: '20px', textAlign: 'center' }}>
        <button 
          className="button" 
          onClick={() => setShowSpeakerNotes(!showSpeakerNotes)}
          style={{ background: '#6c757d' }}
        >
          {showSpeakerNotes ? '👁️ Hide' : '👁️ Show'} Speaker Notes
        </button>
      </div>

      {/* Speaker Notes */}
      {showSpeakerNotes && currentSlide.speakerNotes && (
        <div className="speaker-notes">
          <h4>Speaker Notes</h4>
          <p>{currentSlide.speakerNotes}</p>
        </div>
      )}

      {/* Slide Overview */}
      <div style={{ 
        marginTop: '30px', 
        padding: '20px', 
        background: '#f8f9fa', 
        borderRadius: '8px',
        border: '1px solid #e9ecef'
      }}>
        <h4 style={{ marginBottom: '15px', color: '#495057' }}>Presentation Overview</h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
          {slides.map((slide, index) => (
            <div 
              key={slide.id}
              style={{
                padding: '10px',
                background: 'white',
                borderRadius: '4px',
                border: '1px solid #dee2e6',
                cursor: 'pointer'
              }}
              onClick={() => goToSlide(index)}
            >
              <strong style={{ color: '#495057' }}>
                {index + 1}. {slide.title}
              </strong>
              <p style={{ 
                fontSize: '12px', 
                color: '#6c757d', 
                marginTop: '5px',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap'
              }}>
                {slide.content.replace(/[•\n]/g, ' ').substring(0, 50)}...
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default SlidePresentation
