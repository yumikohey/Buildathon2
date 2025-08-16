import React, { useState } from 'react'
import AudioRecorder from './AudioRecorder'
import SlideGenerator from './SlideGenerator'
import SlidePresentation from './SlidePresentation'
import ExportButton from './ExportButton'
import { Mic, FileText, Download, RotateCcw } from 'lucide-react'

const CreateView = () => {
  const [currentStep, setCurrentStep] = useState(1)
  const [transcript, setTranscript] = useState('')
  const [slides, setSlides] = useState([])
  const [isGenerating, setIsGenerating] = useState(false)

  const handleTranscriptReady = (text) => {
    setTranscript(text)
    setCurrentStep(2)
  }

  const handleSlidesGenerated = (generatedSlides) => {
    setSlides(generatedSlides)
    setCurrentStep(3)
  }

  const resetApp = () => {
    setCurrentStep(1)
    setTranscript('')
    setSlides([])
    setIsGenerating(false)
  }

  const steps = [
    { id: 1, title: 'Record', icon: Mic, description: 'Record your presentation' },
    { id: 2, title: 'Generate', icon: FileText, description: 'Generate slides from transcript' },
    { id: 3, title: 'Export', icon: Download, description: 'Review and export slides' }
  ]

  return (
    <div className="spotify-content">
      <div className="content-header">
        <h1 className="content-title">Create Presentation</h1>
        <p className="content-subtitle">Transform your voice into professional slides</p>
      </div>

      {/* Progress Steps */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        marginBottom: '48px',
        gap: '32px'
      }}>
        {steps.map((step, index) => {
          const Icon = step.icon
          const isActive = currentStep === step.id
          const isCompleted = currentStep > step.id
          
          return (
            <div key={step.id} style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center',
              opacity: isActive || isCompleted ? 1 : 0.5
            }}>
              <div style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                background: isActive ? 'var(--spotify-green)' : 
                           isCompleted ? 'var(--spotify-green)' : 'var(--spotify-light-gray)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '12px',
                transition: 'all 0.3s ease'
              }}>
                <Icon 
                  size={24} 
                  color={isActive || isCompleted ? 'var(--spotify-black)' : 'var(--spotify-text-secondary)'} 
                />
              </div>
              <h3 style={{ 
                fontSize: '16px', 
                fontWeight: 'bold', 
                color: isActive ? 'var(--spotify-text-primary)' : 'var(--spotify-text-secondary)',
                marginBottom: '4px'
              }}>
                {step.title}
              </h3>
              <p style={{ 
                fontSize: '12px', 
                color: 'var(--spotify-text-secondary)',
                textAlign: 'center'
              }}>
                {step.description}
              </p>
              
              {index < steps.length - 1 && (
                <div style={{
                  position: 'absolute',
                  top: '32px',
                  left: '96px',
                  width: '32px',
                  height: '2px',
                  background: isCompleted ? 'var(--spotify-green)' : 'var(--spotify-border)',
                  transition: 'background 0.3s ease'
                }} />
              )}
            </div>
          )
        })}
      </div>

      {/* Step Content */}
      <div style={{
        background: 'var(--spotify-light-gray)',
        borderRadius: '12px',
        padding: '32px',
        marginBottom: '24px',
        border: '1px solid var(--spotify-border)'
      }}>
        {/* Step 1: Audio Recording */}
        {currentStep === 1 && (
          <div className="fade-in">
            <div style={{ textAlign: 'center', marginBottom: '32px' }}>
              <h2 style={{ 
                fontSize: '24px', 
                fontWeight: 'bold', 
                color: 'var(--spotify-text-primary)',
                marginBottom: '8px'
              }}>
                Record Your Presentation
              </h2>
              <p style={{ color: 'var(--spotify-text-secondary)' }}>
                Click the microphone button and start speaking. Your voice will be transcribed automatically.
              </p>
            </div>
            
            <AudioRecorder 
              onTranscriptReady={handleTranscriptReady}
              disabled={false}
            />
          </div>
        )}

        {/* Step 2: Generate Slides */}
        {currentStep === 2 && transcript && (
          <div className="fade-in">
            <div style={{ textAlign: 'center', marginBottom: '32px' }}>
              <h2 style={{ 
                fontSize: '24px', 
                fontWeight: 'bold', 
                color: 'var(--spotify-text-primary)',
                marginBottom: '8px'
              }}>
                Generate Your Slides
              </h2>
              <p style={{ color: 'var(--spotify-text-secondary)' }}>
                Review your transcript and generate professional slides with AI.
              </p>
            </div>

            <div style={{
              background: 'var(--spotify-dark-gray)',
              borderRadius: '8px',
              padding: '24px',
              marginBottom: '32px',
              border: '1px solid var(--spotify-border)'
            }}>
              <h3 style={{ 
                fontSize: '18px', 
                fontWeight: 'bold', 
                color: 'var(--spotify-text-primary)',
                marginBottom: '16px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <FileText size={20} />
                Your Transcript
              </h3>
              <div style={{
                maxHeight: '200px',
                overflowY: 'auto',
                padding: '16px',
                background: 'var(--spotify-black)',
                borderRadius: '6px',
                border: '1px solid var(--spotify-border)'
              }}>
                <p style={{ 
                  color: 'var(--spotify-text-primary)', 
                  lineHeight: '1.6',
                  fontSize: '14px'
                }}>
                  {transcript}
                </p>
              </div>
            </div>
            
            <SlideGenerator 
              transcript={transcript}
              onSlidesGenerated={handleSlidesGenerated}
              isGenerating={isGenerating}
              setIsGenerating={setIsGenerating}
              disabled={false}
            />
          </div>
        )}

        {/* Step 3: Review and Export */}
        {currentStep === 3 && slides.length > 0 && (
          <div className="fade-in">
            <div style={{ textAlign: 'center', marginBottom: '32px' }}>
              <h2 style={{ 
                fontSize: '24px', 
                fontWeight: 'bold', 
                color: 'var(--spotify-text-primary)',
                marginBottom: '8px'
              }}>
                Review Your Presentation
              </h2>
              <p style={{ color: 'var(--spotify-text-secondary)' }}>
                Your slides are ready! Review them and export when you're satisfied.
              </p>
            </div>

            <SlidePresentation slides={slides} />
            
            <div style={{ 
              display: 'flex', 
              justifyContent: 'center', 
              gap: '16px', 
              marginTop: '32px' 
            }}>
              <ExportButton slides={slides} />
              <button 
                onClick={resetApp}
                style={{
                  background: 'var(--spotify-light-gray)',
                  color: 'var(--spotify-text-primary)',
                  border: '1px solid var(--spotify-border)',
                  padding: '12px 24px',
                  borderRadius: '24px',
                  fontSize: '14px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = 'var(--spotify-lighter-gray)'
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'var(--spotify-light-gray)'
                }}
              >
                <RotateCcw size={16} />
                Start Over
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Tips Section */}
      <div style={{
        background: 'var(--spotify-dark-gray)',
        borderRadius: '8px',
        padding: '24px',
        border: '1px solid var(--spotify-border)'
      }}>
        <h3 style={{ 
          fontSize: '18px', 
          fontWeight: 'bold', 
          color: 'var(--spotify-text-primary)',
          marginBottom: '16px'
        }}>
          💡 Tips for better presentations
        </h3>
        <ul style={{ 
          color: 'var(--spotify-text-secondary)', 
          lineHeight: '1.6',
          paddingLeft: '20px'
        }}>
          <li style={{ marginBottom: '8px' }}>Speak clearly and at a moderate pace</li>
          <li style={{ marginBottom: '8px' }}>Structure your content with clear main points</li>
          <li style={{ marginBottom: '8px' }}>Include examples and explanations for complex topics</li>
          <li>Mention when you want to transition to a new slide</li>
        </ul>
      </div>
    </div>
  )
}

export default CreateView
