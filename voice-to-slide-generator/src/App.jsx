import React, { useState } from 'react'
import AudioRecorder from './components/AudioRecorder'
import SlideGenerator from './components/SlideGenerator'
import SlidePresentation from './components/SlidePresentation'
import ExportButton from './components/ExportButton'

function App() {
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

  return (
    <div className="app">
      <header className="header">
        <h1>Voice-to-Slide Generator</h1>
        <p>Transform your spoken ideas into professional slide presentations</p>
      </header>

      <main className="main-content">
        {/* Step 1: Audio Recording */}
        <div className={`step ${currentStep === 1 ? 'active' : ''}`}>
          <h3>Step 1: Record Your Presentation</h3>
          <AudioRecorder 
            onTranscriptReady={handleTranscriptReady}
            disabled={currentStep !== 1}
          />
        </div>

        {/* Step 2: Generate Slides */}
        {transcript && (
          <div className={`step ${currentStep === 2 ? 'active' : ''}`}>
            <h3>Step 2: Generate Slides</h3>
            <div className="transcript">
              <h4>Your Transcript:</h4>
              <p>{transcript}</p>
            </div>
            <SlideGenerator 
              transcript={transcript}
              onSlidesGenerated={handleSlidesGenerated}
              isGenerating={isGenerating}
              setIsGenerating={setIsGenerating}
              disabled={currentStep !== 2}
            />
          </div>
        )}

        {/* Step 3: View and Export Slides */}
        {slides.length > 0 && (
          <div className={`step ${currentStep === 3 ? 'active' : ''}`}>
            <h3>Step 3: Review and Export</h3>
            <SlidePresentation slides={slides} />
            <div style={{ marginTop: '20px', textAlign: 'center' }}>
              <ExportButton slides={slides} />
              <button 
                className="button" 
                onClick={resetApp}
                style={{ marginLeft: '10px' }}
              >
                Start Over
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default App
