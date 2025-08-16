import React, { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Zap, CheckCircle, FileText, MessageSquare, Sparkles, Loader2 } from 'lucide-react'
import { generateSlidesFromTranscriptAPI } from '../services/openaiService'
import { prismicService } from '../services/prismicService'
import '../styles/SlideGenerator.css'

const SlideGenerator = ({ transcript, onSlidesGenerated, isGenerating, setIsGenerating, disabled }) => {
  const [generationProgress, setGenerationProgress] = useState(0)
  const [currentStep, setCurrentStep] = useState('')
  
  const handleGenerateSlides = useCallback(async () => {
    if (!transcript.trim()) {
      return
    }

    setIsGenerating(true)
    setGenerationProgress(0)
    setCurrentStep('Analyzing transcript...')
    
    try {
      // Simulate progress updates for better UX
      const progressSteps = [
        { progress: 20, step: 'Processing audio content...' },
        { progress: 40, step: 'Extracting key topics...' },
        { progress: 60, step: 'Structuring presentation...' },
        { progress: 80, step: 'Generating speaker notes...' },
        { progress: 100, step: 'Finalizing slides...' }
      ]

      // Update progress with realistic timing
      progressSteps.forEach((step, index) => {
        setTimeout(() => {
          setGenerationProgress(step.progress)
          setCurrentStep(step.step)
        }, (index + 1) * 800)
      })

      const slides = await generateSlidesFromTranscriptAPI(transcript)
      
      // Save to Prismic (or local storage as fallback)
      const presentationData = {
        title: slides[0]?.title || 'Voice Presentation',
        description: 'Generated from voice transcript',
        transcript,
        slides,
        slideCount: slides.length,
        duration: Math.ceil(transcript.length / 150), // Rough estimate: 150 chars per minute
        tags: ['voice-generated', 'presentation'],
        featured: false
      }
      
      await prismicService.savePresentation(presentationData)
      onSlidesGenerated(slides)
      
    } catch (error) {
      console.error('Error generating slides:', error)
      setCurrentStep('Generating fallback slides...')
      
      // Generate fallback slides with better structure
      const fallbackSlides = generateFallbackSlides(transcript)
      onSlidesGenerated(fallbackSlides)
      
    } finally {
      setTimeout(() => {
        setIsGenerating(false)
        setGenerationProgress(0)
        setCurrentStep('')
      }, 500)
    }
  }, [transcript, onSlidesGenerated, setIsGenerating])

  const generateFallbackSlides = useCallback((transcript) => {
    const sentences = transcript.split(/[.!?]+/).filter(s => s.trim().length > 0)
    const words = transcript.split(' ').length
    const estimatedDuration = Math.ceil(words / 150) // 150 words per minute average speaking rate
    
    return [
      {
        id: 1,
        type: 'title',
        title: 'Voice Presentation',
        content: 'Generated from your spoken content',
        speakerNotes: 'Welcome to your presentation. This slide deck was automatically generated from your voice input using AI technology.'
      },
      {
        id: 2,
        type: 'content',
        title: 'Key Topics',
        content: sentences.slice(0, 4).map(s => `• ${s.trim()}`).join('\n'),
        speakerNotes: 'These are the main topics extracted from your presentation. Take time to elaborate on each point with examples and context.'
      },
      {
        id: 3,
        type: 'content',
        title: 'Supporting Details',
        content: sentences.slice(4, 8).map(s => `• ${s.trim()}`).join('\n') || '• Additional supporting information\n• Key insights and observations\n• Important context and background',
        speakerNotes: 'Provide detailed explanations and supporting evidence for your main points. Use this slide to dive deeper into the subject matter.'
      },
      {
        id: 4,
        type: 'content',
        title: 'Implementation & Next Steps',
        content: sentences.slice(8, 12).map(s => `• ${s.trim()}`).join('\n') || '• Action items and next steps\n• Implementation strategies\n• Timeline and milestones',
        speakerNotes: 'Outline concrete next steps and actionable items. Help your audience understand how to move forward with the information presented.'
      },
      {
        id: 5,
        type: 'conclusion',
        title: 'Thank You',
        content: 'Questions & Discussion',
        speakerNotes: `Thank you for your attention. This presentation covered the key points from your ${estimatedDuration}-minute voice input. I'm happy to answer any questions or discuss any of these topics in more detail.`
      }
    ]
  }, [])

  const features = [
    { icon: FileText, text: 'Automatic title extraction', color: 'var(--spotify-green)' },
    { icon: MessageSquare, text: 'Content organization into slides', color: 'var(--spotify-green)' },
    { icon: Sparkles, text: 'Speaker notes generation', color: 'var(--spotify-green)' },
    { icon: CheckCircle, text: 'Professional formatting', color: 'var(--spotify-green)' }
  ]

  if (isGenerating) {
    return (
      <motion.div 
        className="slide-generator-loading"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.3 }}
      >
        <div className="loading-content">
          <div className="loading-icon">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            >
              <Loader2 size={48} color="var(--spotify-green)" />
            </motion.div>
          </div>
          
          <h3 className="loading-title">Generating your slide deck...</h3>
          <p className="loading-subtitle">{currentStep}</p>
          
          <div className="progress-container">
            <div className="progress-bar-container">
              <motion.div 
                className="progress-bar-fill"
                initial={{ width: 0 }}
                animate={{ width: `${generationProgress}%` }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              />
            </div>
            <span className="progress-text">{generationProgress}%</span>
          </div>
          
          <p className="loading-description">
            This may take a few moments while we analyze your content and create professional slides with speaker notes.
          </p>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div 
      className="slide-generator"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="generator-content">
        <div className="generator-header">
          <div className="header-icon">
            <Zap size={32} color="var(--spotify-green)" />
          </div>
          <div className="header-text">
            <h2 className="generator-title">Ready to Generate Slides</h2>
            <p className="generator-description">
              Transform your transcript into a professional presentation with AI-powered slide generation
            </p>
          </div>
        </div>

        <motion.button 
          className="generate-button"
          onClick={handleGenerateSlides}
          disabled={disabled || !transcript.trim()}
          whileHover={{ scale: disabled ? 1 : 1.02 }}
          whileTap={{ scale: disabled ? 1 : 0.98 }}
          transition={{ duration: 0.2 }}
        >
          <Zap size={20} />
          <span>Generate Slide Deck</span>
        </motion.button>

        <div className="features-grid">
          <AnimatePresence>
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="feature-item"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <div className="feature-icon">
                  <feature.icon size={16} color={feature.color} />
                </div>
                <span className="feature-text">{feature.text}</span>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="generator-stats">
          <div className="stat-item">
            <span className="stat-label">Words</span>
            <span className="stat-value">{transcript.split(' ').length}</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <span className="stat-label">Est. Duration</span>
            <span className="stat-value">{Math.ceil(transcript.split(' ').length / 150)}min</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <span className="stat-label">Expected Slides</span>
            <span className="stat-value">5+</span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default SlideGenerator
