import React, { useState, useRef, useEffect } from 'react'
import { transcribeAudio } from '../services/openaiService'

const AudioRecorder = ({ onTranscriptReady, disabled }) => {
  const [isRecording, setIsRecording] = useState(false)
  const [isTranscribing, setIsTranscribing] = useState(false)
  const [audioURL, setAudioURL] = useState('')
  const [transcript, setTranscript] = useState('')
  const [error, setError] = useState('')
  const [recordingTime, setRecordingTime] = useState(0)
  
  const mediaRecorderRef = useRef(null)
  const chunksRef = useRef([])
  const timerRef = useRef(null)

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
        
        // Stop all tracks
        stream.getTracks().forEach(track => track.stop())
        
        // Automatically start transcription
        await transcribeRecordedAudio(blob)
      }

      mediaRecorderRef.current.start()
      setIsRecording(true)

      // Start timer
      timerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1)
      }, 1000)

    } catch (err) {
      setError('Error accessing microphone: ' + err.message)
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

  const handleFileUpload = async (event) => {
    const file = event.target.files[0]
    if (file) {
      const url = URL.createObjectURL(file)
      setAudioURL(url)
      setTranscript('') // Clear any existing transcript
      setError('')
      
      // Automatically transcribe uploaded file
      await transcribeUploadedFile(file)
    }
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
      // Get the blob from the audio URL
      const response = await fetch(audioURL)
      const blob = await response.blob()
      await transcribeRecordedAudio(blob)
    }
  }

  const clearTranscript = () => {
    setTranscript('')
    setError('')
  }

  const submitTranscript = () => {
    if (transcript.trim()) {
      onTranscriptReady(transcript.trim())
    } else {
      setError('Please provide a transcript before proceeding.')
    }
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div>
      <div style={{ marginBottom: '20px', padding: '15px', backgroundColor: '#f0f8ff', borderRadius: '5px', fontSize: '14px' }}>
        <h4 style={{ marginTop: 0, color: '#2c5aa0' }}>How to get your transcript:</h4>
        <ul style={{ marginBottom: 0 }}>
          <li><strong>Live Recording:</strong> Start recording and speak - AI transcription happens automatically when you stop</li>
          <li><strong>Audio File:</strong> Upload your file - AI transcription starts automatically</li>
          <li><strong>Manual Entry:</strong> Type or paste your content directly into the text area</li>
        </ul>
        <p style={{ margin: '10px 0 0 0', fontSize: '12px', color: '#666' }}>
          ✨ Powered by OpenAI Whisper for accurate transcription
        </p>
      </div>
      
      <div className="audio-controls">
        {!isRecording ? (
          <button 
            className="button" 
            onClick={startRecording}
            disabled={disabled}
          >
            🎤 Start Recording
          </button>
        ) : (
          <>
            <button 
              className="button danger" 
              onClick={stopRecording}
            >
              ⏹️ Stop Recording
            </button>
            <div className="recording-indicator">
              <div className="recording-dot"></div>
              Recording... {formatTime(recordingTime)}
            </div>
          </>
        )}
      </div>

      <div style={{ margin: '15px 0' }}>
        <label htmlFor="audio-upload">Or upload an audio file:</label>
        <input 
          id="audio-upload"
          type="file" 
          accept="audio/*" 
          onChange={handleFileUpload}
          disabled={disabled || isRecording}
          style={{ marginLeft: '10px' }}
        />
      </div>

      {audioURL && (
        <div style={{ margin: '15px 0' }}>
          <audio controls src={audioURL} style={{ width: '100%' }} />
          
          {/* Retry transcription button */}
          {!isRecording && !isTranscribing && (
            <div style={{ marginTop: '10px', textAlign: 'center' }}>
              <button 
                className="button"
                onClick={retranscribeAudio}
                disabled={disabled}
                style={{ fontSize: '14px' }}
              >
                🔄 Re-transcribe Audio
              </button>
              <p style={{ fontSize: '12px', color: '#666', marginTop: '5px' }}>
                Click to transcribe the audio again using AI
              </p>
            </div>
          )}
        </div>
      )}

      {isTranscribing && (
        <div className="loading">
          <div className="loading-spinner"></div>
          <p>AI is transcribing your audio...</p>
          <p style={{ fontSize: '12px', color: '#666', marginTop: '5px' }}>
            This may take a few moments depending on audio length
          </p>
        </div>
      )}

      {transcript && (
        <div>
          <h4>Transcript:</h4>
          <textarea
            value={transcript}
            onChange={handleManualTranscript}
            placeholder="Your transcript will appear here, or you can type/edit it manually..."
            rows={6}
            style={{ 
              width: '100%', 
              padding: '10px', 
              border: '1px solid #ddd', 
              borderRadius: '5px',
              fontSize: '14px',
              fontFamily: 'inherit'
            }}
          />
          <div style={{ marginTop: '10px' }}>
            <button 
              className="button" 
              onClick={submitTranscript}
              disabled={disabled}
            >
              Generate Slides from Transcript
            </button>
            <button 
              className="button"
              onClick={clearTranscript}
              disabled={disabled}
              style={{ marginLeft: '10px', backgroundColor: '#ff6b6b', borderColor: '#ff5252' }}
            >
              Clear Transcript
            </button>
          </div>
        </div>
      )}

      {!transcript && !isRecording && !isTranscribing && (
        <div>
          <h4>Manual Transcript Entry:</h4>
          <textarea
            value={transcript}
            onChange={handleManualTranscript}
            placeholder="If automatic transcription doesn't work, you can type your presentation content here..."
            rows={6}
            style={{ 
              width: '100%', 
              padding: '10px', 
              border: '1px solid #ddd', 
              borderRadius: '5px',
              fontSize: '14px',
              fontFamily: 'inherit'
            }}
          />
          <div style={{ marginTop: '10px' }}>
            <button 
              className="button" 
              onClick={submitTranscript}
              disabled={disabled || !transcript.trim()}
            >
              Generate Slides from Transcript
            </button>
            {transcript.trim() && (
              <button 
                className="button"
                onClick={clearTranscript}
                disabled={disabled}
                style={{ marginLeft: '10px', backgroundColor: '#ff6b6b', borderColor: '#ff5252' }}
              >
                Clear Transcript
              </button>
            )}
          </div>
        </div>
      )}

      {error && (
        <div className="error">
          {error}
        </div>
      )}
    </div>
  )
}

export default AudioRecorder
