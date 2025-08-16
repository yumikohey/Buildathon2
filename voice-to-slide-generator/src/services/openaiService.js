// OpenAI service for generating slides and speech-to-text transcription
import OpenAI from 'openai'

const MOCK_DELAY = 2000; // Simulate API call delay

// Initialize OpenAI client
const getOpenAI = () => {
  const apiKey = import.meta.env.VITE_OPENAI_API_KEY
  if (!apiKey) {
    console.warn('OpenAI API key not found. Using mock services.')
    return null
  }
  return new OpenAI({
    apiKey: apiKey,
    dangerouslyAllowBrowser: true // Note: In production, you should use a backend service
  })
}

// Speech-to-text transcription using OpenAI Whisper
export const transcribeAudio = async (audioBlob) => {
  const openai = getOpenAI()
  
  if (!openai) {
    throw new Error('OpenAI API key not configured. Please add VITE_OPENAI_API_KEY to your .env file.')
  }

  try {
    // Convert blob to File object that OpenAI expects
    const audioFile = new File([audioBlob], 'audio.webm', { type: audioBlob.type })
    
    const transcription = await openai.audio.transcriptions.create({
      file: audioFile,
      model: 'whisper-1',
      language: 'en', // Optional: specify language
      response_format: 'text'
    })
    
    return transcription
  } catch (error) {
    console.error('Error transcribing audio:', error)
    throw new Error(`Transcription failed: ${error.message}`)
  }
}

// export const generateSlidesFromTranscript = async (transcript) => {
//   // Simulate API call delay
//   await new Promise(resolve => setTimeout(resolve, MOCK_DELAY));
  
//   // For demo purposes, we'll generate slides based on transcript analysis
//   // In production, this would call OpenAI API
//   const slides = generateMockSlides(transcript);
  
//   return slides;
// };

const generateMockSlides = (transcript) => {
  // Simple slide generation logic for demo
  const words = transcript.split(' ');
  const sentences = transcript.split(/[.!?]+/).filter(s => s.trim().length > 0);
  
  // Generate title slide
  const titleSlide = {
    id: 1,
    type: 'title',
    title: extractTitle(transcript),
    content: 'Generated from your voice presentation',
    speakerNotes: 'Welcome to your presentation. This slide deck was automatically generated from your spoken content.'
  };

  // Generate content slides based on transcript analysis
  const contentSlides = generateContentSlides(sentences);
  
  // Generate conclusion slide
  const conclusionSlide = {
    id: contentSlides.length + 2,
    type: 'conclusion',
    title: 'Thank You',
    content: 'Questions & Discussion',
    speakerNotes: 'Thank you for your attention. I\'m happy to answer any questions you may have about the topics we\'ve covered today.'
  };

  return [titleSlide, ...contentSlides, conclusionSlide];
};

const extractTitle = (transcript) => {
  // Simple title extraction - look for key phrases or use first meaningful sentence
  const firstSentence = transcript.split(/[.!?]/)[0].trim();
  
  // Common presentation starters
  const titleIndicators = [
    'today i will talk about',
    'i want to discuss',
    'let me present',
    'i will cover',
    'this presentation is about'
  ];
  
  const lowerTranscript = transcript.toLowerCase();
  for (const indicator of titleIndicators) {
    const index = lowerTranscript.indexOf(indicator);
    if (index !== -1) {
      const titlePart = transcript.substring(index + indicator.length).split(/[.!?]/)[0].trim();
      return capitalizeTitle(titlePart) || 'Presentation Topic';
    }
  }
  
  // Fallback: use first sentence or generate generic title
  return firstSentence.length > 5 && firstSentence.length < 100 
    ? capitalizeTitle(firstSentence)
    : 'Voice Presentation';
};

const capitalizeTitle = (text) => {
  return text.split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
};

const generateContentSlides = (sentences) => {
  const slides = [];
  const minSentencesPerSlide = 2;
  const maxSentencesPerSlide = 4;
  
  let currentSlideIndex = 2; // Start after title slide
  let sentenceIndex = 0;
  
  while (sentenceIndex < sentences.length && slides.length < 8) { // Max 8 content slides
    const sentencesForSlide = sentences.slice(
      sentenceIndex, 
      sentenceIndex + Math.min(maxSentencesPerSlide, sentences.length - sentenceIndex)
    );
    
    if (sentencesForSlide.length === 0) break;
    
    const slideTitle = extractSlideTitle(sentencesForSlide[0]);
    const slideContent = formatSlideContent(sentencesForSlide);
    const speakerNotes = generateSpeakerNotes(sentencesForSlide);
    
    slides.push({
      id: currentSlideIndex,
      type: 'content',
      title: slideTitle,
      content: slideContent,
      speakerNotes: speakerNotes
    });
    
    sentenceIndex += sentencesForSlide.length;
    currentSlideIndex++;
  }
  
  // Ensure we have at least 3 content slides (requirement: ≥5 slides total)
  while (slides.length < 3) {
    slides.push({
      id: slides.length + 2,
      type: 'content',
      title: `Key Point ${slides.length + 1}`,
      content: 'Additional content based on your presentation',
      speakerNotes: 'Expand on this topic with relevant details and examples.'
    });
  }
  
  return slides;
};

const extractSlideTitle = (sentence) => {
  // Extract meaningful title from sentence
  const cleanSentence = sentence.trim();
  const words = cleanSentence.split(' ');
  
  // If sentence is short enough, use it as title
  if (words.length <= 8) {
    return capitalizeTitle(cleanSentence);
  }
  
  // Extract first few words as title
  const titleWords = words.slice(0, 6).join(' ');
  return capitalizeTitle(titleWords) + '...';
};

const formatSlideContent = (sentences) => {
  // Format sentences as bullet points
  return sentences
    .map(sentence => sentence.trim())
    .filter(sentence => sentence.length > 0)
    .map(sentence => `• ${sentence}`)
    .join('\n');
};

const generateSpeakerNotes = (sentences) => {
  const content = sentences.join(' ').trim();
  return `Speaker notes: Elaborate on these points - ${content.substring(0, 150)}${content.length > 150 ? '...' : ''}`;
};


export const generateSlidesFromTranscriptAPI = async (transcript) => {
  const openai = getOpenAI()
  
  if (!openai) {
    throw new Error('OpenAI API key not configured. Please add VITE_OPENAI_API_KEY to your .env file.')
  }

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: `You are an expert presentation designer. Generate a structured slide deck from the given transcript. 
          Return ONLY a valid JSON object with this exact structure:
          {
            "slides": [
              {
                "id": 1,
                "type": "title",
                "title": "Presentation Title",
                "content": "Subtitle or brief description",
                "speakerNotes": "Notes for the speaker"
              },
              {
                "id": 2,
                "type": "content",
                "title": "Slide Title",
                "content": "• Bullet point 1\\n• Bullet point 2\\n• Bullet point 3",
                "speakerNotes": "Detailed speaker notes"
              }
            ]
          }
          
          Requirements:
          - Generate at least 5 slides total (1 title + 3+ content + 1 conclusion)
          - Include a title slide, content slides, and a conclusion slide
          - Format content as bullet points using • symbol
          - Keep titles concise (under 60 characters)
          - Make speaker notes detailed and helpful
          - Ensure all JSON is properly formatted`
        },
        {
          role: 'user',
          content: `Create a slide deck from this transcript: ${transcript}`
        }
      ],
      max_tokens: 2000,
      temperature: 0.7
    })

    const responseContent = completion.choices[0].message.content.trim()
    
    // Parse the JSON response
    let slidesData
    try {
      slidesData = JSON.parse(responseContent)
    } catch (parseError) {
      console.error('Failed to parse OpenAI response as JSON:', parseError)
      console.error('Response content:', responseContent)
      throw new Error('Invalid JSON response from OpenAI')
    }

    // Validate the response structure
    if (!slidesData.slides || !Array.isArray(slidesData.slides)) {
      throw new Error('Invalid slide data structure from OpenAI')
    }

    // Ensure we have at least 5 slides
    if (slidesData.slides.length < 5) {
      throw new Error('Generated slide deck must have at least 5 slides')
    }

    return slidesData.slides
    
  } catch (error) {
    console.error('Error generating slides from transcript:', error)
    
    // If OpenAI fails, fall back to mock slides
    if (error.message.includes('OpenAI') || error.message.includes('API')) {
      console.warn('OpenAI API failed, falling back to mock slide generation')
      return generateMockSlides(transcript)
    }
    
    throw new Error(`Slide generation failed: ${error.message}`)
  }
}
