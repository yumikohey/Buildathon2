import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Mic, 
  Square, 
  Upload, 
  FileAudio, 
  Play, 
  Pause, 
  RotateCcw, 
  Check, 
  AlertCircle, 
  Loader2,
  Clock,
  Trash2,
  Edit3
} from 'lucide-react'
import { transcribeAudio } from '../services/openaiService'

const AudioRecorder = ({ onTranscriptReady, disabled }) => {
  const [isRecording, setIsRecording] = useState(false)
  const [isTranscribing, setIsTranscribing] = useState(false)
  const [audioURL, setAudioURL] = useState('')
  const [transcript, setTranscript] = useState('')
  const [error, setError] = useState('')
  const [recordingTime, setRecordingTime] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [dragActive, setDragActive] = useState(false)
  
  const mediaRecorderRef = useRef(null)
  const chunksRef = useRef([])
  const timerRef = useRef(null)
  const audioRef = useRef(null)
  const fileInputRef = useRef(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current)
      }
    }
  }, [])

  const startRecording = async () => {
    try {
      setError('')
      setTranscript('')
      setRecordingTime(0)
      chunksRef.current = []

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      
      mediaRecorderRef.current = new MediaRecorder(stream)
      
      mediaRecorderRef.current.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunksRef.current.push(event.data)
        }
      }

      mediaRecorderRef.current.onstop = async () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' })
        const url = URL.createObjectURL(blob)
        setAudioURL(url)
        
        stream.getTracks().forEach(track => track.stop())
        await transcribeRecordedAudio(blob)
      }

      mediaRecorderRef.current.start()
      setIsRecording(true)

      timerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1)
      }, 1000)

    } catch (err) {
      setError('Unable to access microphone. Please check your permissions and try again.')
    }
  }

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop()
      setIsRecording(false)
    }

    if (timerRef.current) {
      clearInterval(timerRef.current)
    }
  }

  const transcribeRecordedAudio = async (audioBlob) => {
    setIsTranscribing(true)
    setError('')
    
    try {
      const transcription = await transcribeAudio(audioBlob)
      setTranscript(transcription)
    } catch (error) {
      setError(`Transcription failed: ${error.message}`)
    } finally {
      setIsTranscribing(false)
    }
  }

  const handleFileUpload = async (file) => {
    if (file && file.type.startsWith('audio/')) {
      const url = URL.createObjectURL(file)
      setAudioURL(url)
      setTranscript('')
      setError('')
      
      await transcribeUploadedFile(file)
    } else {
      setError('Please select a valid audio file.')
    }
  }

  const handleFileInputChange = (event) => {
    const file = event.target.files[0]
    if (file) {
      handleFileUpload(file)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setDragActive(false)
    const file = e.dataTransfer.files[0]
    if (file) {
      handleFileUpload(file)
    }
  }

  const handleDragOver = (e) => {
    e.preventDefault()
    setDragActive(true)
  }

  const handleDragLeave = (e) => {
    e.preventDefault()
    setDragActive(false)
  }

  const transcribeUploadedFile = async (file) => {
    setIsTranscribing(true)
    
    try {
      const transcription = await transcribeAudio(file)
      setTranscript(transcription)
    } catch (error) {
      setError(`Transcription failed: ${error.message}. You can manually enter the transcript below.`)
    } finally {
      setIsTranscribing(false)
    }
  }

  const handleManualTranscript = (event) => {
    setTranscript(event.target.value)
  }

  const retranscribeAudio = async () => {
    if (audioURL) {
      const response = await fetch(audioURL)
      const blob = await response.blob()
      await transcribeRecordedAudio(blob)
    }
  }

  const clearAll = () => {
    setTranscript('')
    setError('')
    setAudioURL('')
    setRecordingTime(0)
    setIsPlaying(false)
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
    }
  }

  const submitTranscript = () => {
    if (transcript.trim()) {
      onTranscriptReady(transcript.trim())
    } else {
      setError('Please provide a transcript before proceeding.')
    }
  }

  const togglePlayback = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
      } else {
        audioRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="audio-recorder">
      {/* Instructions Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="instructions-card"
        style={{
          background: 'linear-gradient(135deg, var(--spotify-green), #1ed760)',
          borderRadius: '12px',
          padding: '24px',
          marginBottom: '32px',
          color: 'var(--spotify-black)',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'linear-gradient(45deg, rgba(255,255,255,0.1) 0%, transparent 50%)',
          pointerEvents: 'none'
        }} />
        
        <div style={{ position: 'relative', zIndex: 1 }}>
          <h3 style={{ 
            fontSize: '20px', 
            fontWeight: 'bold', 
            marginBottom: '16px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <Mic size={24} />
            How to Create Your Transcript
          </h3>
          
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
            gap: '16px',
            marginBottom: '16px'
          }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
              <div style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                background: 'rgba(0,0,0,0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <Mic size={16} />
              </div>
              <div>
                <h4 style={{ fontWeight: 'bold', marginBottom: '4px' }}>Live Recording</h4>
                <p style={{ fontSize: '14px', opacity: 0.9 }}>
                  Click record and speak - AI transcription happens automatically
                </p>
              </div>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
              <div style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                background: 'rgba(0,0,0,0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <Upload size={16} />
              </div>
              <div>
                <h4 style={{ fontWeight: 'bold', marginBottom: '4px' }}>Audio Upload</h4>
                <p style={{ fontSize: '14px', opacity: 0.9 }}>
                  Drag & drop or select your audio file for transcription
                </p>
              </div>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
              <div style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                background: 'rgba(0,0,0,0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <Edit3 size={16} />
              </div>
              <div>
                <h4 style={{ fontWeight: 'bold', marginBottom: '4px' }}>Manual Entry</h4>
                <p style={{ fontSize: '14px', opacity: 0.9 }}>
                  Type or paste your presentation content directly
                </p>
              </div>
            </div>
          </div>
          
          <div style={{
            padding: '12px 16px',
            background: 'rgba(0,0,0,0.1)',
            borderRadius: '8px',
            fontSize: '12px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <span>✨</span>
            <span>Powered by OpenAI Whisper for accurate transcription</span>
          </div>
        </div>
      </motion.div>

      {/* Recording Controls */}
      <div style={{
        background: 'var(--spotify-light-gray)',
        borderRadius: '12px',
        padding: '32px',
        marginBottom: '24px',
        border: '1px solid var(--spotify-border)'
      }}>
        <h3 style={{
          fontSize: '18px',
          fontWeight: 'bold',
          color: 'var(--spotify-text-primary)',
          marginBottom: '24px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          <Mic size={20} />
          Voice Recording
        </h3>

        <div style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center', 
          gap: '24px' 
        }}>
          {!isRecording ? (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={startRecording}
              disabled={disabled}
              style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                background: 'var(--spotify-green)',
                border: 'none',
                color: 'var(--spotify-black)',
                cursor: disabled ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '16px',
                fontWeight: 'bold',
                boxShadow: '0 8px 24px rgba(29, 185, 84, 0.3)',
                transition: 'all 0.2s ease',
                opacity: disabled ? 0.5 : 1
              }}
            >
              <Mic size={32} />
            </motion.button>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
                style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '50%',
                  background: '#ff4444',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative'
                }}
              >
                <div style={{
                  position: 'absolute',
                  width: '100%',
                  height: '100%',
                  borderRadius: '50%',
                  background: '#ff4444',
                  opacity: 0.3,
                  animation: 'pulse 1.5s infinite'
                }} />
                <Mic size={32} color="white" style={{ position: 'relative', zIndex: 1 }} />
              </motion.div>
              
              <div style={{ textAlign: 'center' }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  color: 'var(--spotify-text-primary)',
                  fontSize: '18px',
                  fontWeight: 'bold',
                  marginBottom: '8px'
                }}>
                  <div style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: '#ff4444',
                    animation: 'blink 1s infinite'
                  }} />
                  Recording...
                </div>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  color: 'var(--spotify-text-secondary)',
                  fontSize: '14px'
                }}>
                  <Clock size={16} />
                  {formatTime(recordingTime)}
                </div>
              </div>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={stopRecording}
                style={{
                  background: 'var(--spotify-light-gray)',
                  color: 'var(--spotify-text-primary)',
                  border: '2px solid var(--spotify-border)',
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
              >
                <Square size={16} />
                Stop Recording
              </motion.button>
            </div>
          )}
        </div>
      </div>

      {/* File Upload */}
      <div style={{
        background: 'var(--spotify-light-gray)',
        borderRadius: '12px',
        padding: '32px',
        marginBottom: '24px',
        border: '1px solid var(--spotify-border)'
      }}>
        <h3 style={{
          fontSize: '18px',
          fontWeight: 'bold',
          color: 'var(--spotify-text-primary)',
          marginBottom: '24px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          <Upload size={20} />
          Upload Audio File
        </h3>

        <div
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onClick={() => fileInputRef.current?.click()}
          style={{
            border: `2px dashed ${dragActive ? 'var(--spotify-green)' : 'var(--spotify-border)'}`,
            borderRadius: '12px',
            padding: '48px 24px',
            textAlign: 'center',
            cursor: disabled || isRecording ? 'not-allowed' : 'pointer',
            background: dragActive ? 'rgba(29, 185, 84, 0.1)' : 'var(--spotify-dark-gray)',
            transition: 'all 0.2s ease',
            opacity: disabled || isRecording ? 0.5 : 1
          }}
        >
          <motion.div
            animate={dragActive ? { scale: 1.05 } : { scale: 1 }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}
          >
            <div style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              background: dragActive ? 'var(--spotify-green)' : 'var(--spotify-lighter-gray)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.2s ease'
            }}>
              <FileAudio size={32} color={dragActive ? 'var(--spotify-black)' : 'var(--spotify-text-secondary)'} />
            </div>
            
            <div>
              <p style={{
                fontSize: '16px',
                fontWeight: 'bold',
                color: 'var(--spotify-text-primary)',
                marginBottom: '8px'
              }}>
                {dragActive ? 'Drop your audio file here' : 'Drag & drop your audio file'}
              </p>
              <p style={{
                fontSize: '14px',
                color: 'var(--spotify-text-secondary)',
                marginBottom: '16px'
              }}>
                or click to browse files
              </p>
              <p style={{
                fontSize: '12px',
                color: 'var(--spotify-text-muted)'
              }}>
                Supports MP3, WAV, M4A, and other audio formats
              </p>
            </div>
          </motion.div>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="audio/*"
          onChange={handleFileInputChange}
          disabled={disabled || isRecording}
          style={{ display: 'none' }}
        />
      </div>

      {/* Audio Player */}
      <AnimatePresence>
        {audioURL && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            style={{
              background: 'var(--spotify-light-gray)',
              borderRadius: '12px',
              padding: '24px',
              marginBottom: '24px',
              border: '1px solid var(--spotify-border)'
            }}
          >
            <h3 style={{
              fontSize: '18px',
              fontWeight: 'bold',
              color: 'var(--spotify-text-primary)',
              marginBottom: '16px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}>
              <FileAudio size={20} />
              Audio Playback
            </h3>

            <div style={{
              background: 'var(--spotify-dark-gray)',
              borderRadius: '8px',
              padding: '16px',
              marginBottom: '16px'
            }}>
              <audio
                ref={audioRef}
                src={audioURL}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onEnded={() => setIsPlaying(false)}
                style={{ width: '100%' }}
                controls
              />
            </div>

            {!isRecording && !isTranscribing && (
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={retranscribeAudio}
                  disabled={disabled}
                  style={{
                    background: 'var(--spotify-green)',
                    color: 'var(--spotify-black)',
                    border: 'none',
                    padding: '10px 20px',
                    borderRadius: '20px',
                    fontSize: '14px',
                    fontWeight: 'bold',
                    cursor: disabled ? 'not-allowed' : 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    opacity: disabled ? 0.5 : 1,
                    transition: 'all 0.2s ease'
                  }}
                >
                  <RotateCcw size={16} />
                  Re-transcribe
                </motion.button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Transcription Loading */}
      <AnimatePresence>
        {isTranscribing && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            style={{
              background: 'var(--spotify-light-gray)',
              borderRadius: '12px',
              padding: '32px',
              marginBottom: '24px',
              border: '1px solid var(--spotify-border)',
              textAlign: 'center'
            }}
          >
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '16px'
            }}>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              >
                <Loader2 size={32} color="var(--spotify-green)" />
              </motion.div>
              
              <div>
                <h3 style={{
                  fontSize: '18px',
                  fontWeight: 'bold',
                  color: 'var(--spotify-text-primary)',
                  marginBottom: '8px'
                }}>
                  AI is transcribing your audio...
                </h3>
                <p style={{
                  fontSize: '14px',
                  color: 'var(--spotify-text-secondary)'
                }}>
                  This may take a few moments depending on audio length
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Transcript Editor */}
      <AnimatePresence>
        {(transcript || (!isRecording && !isTranscribing)) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            style={{
              background: 'var(--spotify-light-gray)',
              borderRadius: '12px',
              padding: '32px',
              marginBottom: '24px',
              border: '1px solid var(--spotify-border)'
            }}
          >
            <h3 style={{
              fontSize: '18px',
              fontWeight: 'bold',
              color: 'var(--spotify-text-primary)',
              marginBottom: '16px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}>
              <Edit3 size={20} />
              {transcript ? 'Review & Edit Transcript' : 'Manual Transcript Entry'}
            </h3>

            <div style={{
              background: 'var(--spotify-dark-gray)',
              borderRadius: '8px',
              padding: '4px',
              border: '1px solid var(--spotify-border)'
            }}>
              <textarea
                value={transcript}
                onChange={handleManualTranscript}
                placeholder={transcript ? "Review and edit your transcript..." : "Type or paste your presentation content here..."}
                rows={8}
                style={{
                  width: '100%',
                  background: 'transparent',
                  border: 'none',
                  padding: '16px',
                  color: 'var(--spotify-text-primary)',
                  fontSize: '14px',
                  fontFamily: 'inherit',
                  lineHeight: '1.6',
                  resize: 'vertical',
                  outline: 'none'
                }}
              />
            </div>

            <div style={{ 
              display: 'flex', 
              gap: '12px', 
              marginTop: '20px',
              flexWrap: 'wrap'
            }}>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={submitTranscript}
                disabled={disabled || !transcript.trim()}
                style={{
                  background: transcript.trim() ? 'var(--spotify-green)' : 'var(--spotify-lighter-gray)',
                  color: transcript.trim() ? 'var(--spotify-black)' : 'var(--spotify-text-muted)',
                  border: 'none',
                  padding: '12px 24px',
                  borderRadius: '24px',
                  fontSize: '14px',
                  fontWeight: 'bold',
                  cursor: (disabled || !transcript.trim()) ? 'not-allowed' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  transition: 'all 0.2s ease',
                  flex: '1',
                  minWidth: '200px',
                  justifyContent: 'center'
                }}
              >
                <Check size={16} />
                Generate Slides from Transcript
              </motion.button>

              {(transcript || audioURL) && (
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={clearAll}
                  disabled={disabled}
                  style={{
                    background: 'var(--spotify-light-gray)',
                    color: 'var(--spotify-text-primary)',
                    border: '1px solid var(--spotify-border)',
                    padding: '12px 20px',
                    borderRadius: '24px',
                    fontSize: '14px',
                    fontWeight: 'bold',
                    cursor: disabled ? 'not-allowed' : 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    transition: 'all 0.2s ease',
                    opacity: disabled ? 0.5 : 1
                  }}
                >
                  <Trash2 size={16} />
                  Clear All
                </motion.button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Error Message */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            style={{
              background: 'linear-gradient(135deg, #ff4444, #cc3333)',
              borderRadius: '12px',
              padding: '20px',
              marginBottom: '24px',
              color: 'white',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '12px'
            }}
          >
            <AlertCircle size={20} style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <h4 style={{ fontWeight: 'bold', marginBottom: '4px' }}>Error</h4>
              <p style={{ fontSize: '14px', lineHeight: '1.5' }}>{error}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        @keyframes pulse {
          0% { transform: scale(1); opacity: 0.8; }
          50% { transform: scale(1.2); opacity: 0.4; }
          100% { transform: scale(1); opacity: 0.8; }
        }
        
        @keyframes blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0.3; }
        }
        
        .audio-recorder textarea::placeholder {
          color: var(--spotify-text-muted);
        }
        
        .audio-recorder textarea:focus {
          outline: 2px solid var(--spotify-green);
          outline-offset: 2px;
        }
      `}</style>
    </div>
  )
}

export default AudioRecorder
