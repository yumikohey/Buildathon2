import React from 'react'
import { generateSlidesFromTranscriptAPI } from '../services/openaiService'

const SlideGenerator = ({ transcript, onSlidesGenerated, isGenerating, setIsGenerating, disabled }) => {
  
  const handleGenerateSlides = async () => {
    if (!transcript.trim()) {
      return
    }

    setIsGenerating(true)
    
    try {
      const slides = await generateSlidesFromTranscriptAPI(transcript)
      onSlidesGenerated(slides)
    } catch (error) {
      console.error('Error generating slides:', error)
      // For demo purposes, generate fallback slides
      const fallbackSlides = generateFallbackSlides(transcript)
      onSlidesGenerated(fallbackSlides)
    } finally {
      setIsGenerating(false)
    }
  }

  const generateFallbackSlides = (transcript) => {
    // Simple fallback slide generation
    const sentences = transcript.split(/[.!?]+/).filter(s => s.trim().length > 0)
    
    return [
      {
        id: 1,
        type: 'title',
        title: 'Voice Presentation',
        content: 'Generated from your spoken content',
        speakerNotes: 'Welcome to your presentation. This slide deck was automatically generated from your voice input.'
      },
      {
        id: 2,
        type: 'content',
        title: 'Main Content',
        content: sentences.slice(0, 3).map(s => `• ${s.trim()}`).join('\n'),
        speakerNotes: 'Discuss the main points from your presentation.'
      },
      {
        id: 3,
        type: 'content',
        title: 'Key Points',
        content: sentences.slice(3, 6).map(s => `• ${s.trim()}`).join('\n') || '• Additional key points from your presentation',
        speakerNotes: 'Elaborate on these key points with examples and details.'
      },
      {
        id: 4,
        type: 'content',
        title: 'Details',
        content: sentences.slice(6, 9).map(s => `• ${s.trim()}`).join('\n') || '• Supporting details and information',
        speakerNotes: 'Provide supporting details and context for your audience.'
      },
      {
        id: 5,
        type: 'conclusion',
        title: 'Thank You',
        content: 'Questions & Discussion',
        speakerNotes: 'Thank you for your attention. Open the floor for questions and discussion.'
      }
    ]
  }

  if (isGenerating) {
    return (
      <div className="loading">
        <div className="loading-spinner"></div>
        <p>Generating your slide deck...</p>
        <p style={{ fontSize: '14px', color: '#666', marginTop: '10px' }}>
          This may take a few moments while we analyze your content and create professional slides.
        </p>
      </div>
    )
  }

  return (
    <div>
      <p style={{ marginBottom: '15px', color: '#666' }}>
        Ready to generate your slide deck? We'll analyze your transcript and create a professional presentation with at least 5 slides including speaker notes.
      </p>
      
      <button 
        className="button" 
        onClick={handleGenerateSlides}
        disabled={disabled || !transcript.trim()}
        style={{ fontSize: '16px', padding: '15px 30px' }}
      >
        🎯 Generate Slide Deck
      </button>
      
      <div style={{ marginTop: '15px', fontSize: '14px', color: '#888' }}>
        <p>✓ Automatic title extraction</p>
        <p>✓ Content organization into slides</p>
        <p>✓ Speaker notes generation</p>
        <p>✓ Professional formatting</p>
      </div>
    </div>
  )
}

export default SlideGenerator
