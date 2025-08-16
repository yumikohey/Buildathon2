# Voice-to-Slide Generator

Transform your spoken ideas into professional slide presentations using AI-powered speech-to-text transcription.

## Features

- 🎤 **Live Recording**: Record your voice directly in the browser
- 📁 **Audio Upload**: Upload existing audio files for transcription
- 🤖 **AI Transcription**: Powered by OpenAI Whisper for accurate speech-to-text
- 📊 **Slide Generation**: Automatically generate structured presentation slides
- ✏️ **Manual Editing**: Edit transcripts and customize slide content
- 📤 **Export Options**: Export your presentation in various formats

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure OpenAI API

1. Copy the environment variables template:
```bash
cp .env.example .env
```

2. Get your OpenAI API key from [OpenAI Platform](https://platform.openai.com/account/api-keys)

3. Add your API key to the `.env` file:
```
VITE_OPENAI_API_KEY=your_openai_api_key_here
```

### 3. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to view the application.

## Usage

1. **Record or Upload Audio**: Use the microphone to record live or upload an audio file
2. **AI Transcription**: The system automatically transcribes your audio using OpenAI Whisper
3. **Review and Edit**: Edit the transcript if needed
4. **Generate Slides**: Create a professional slide deck from your transcript
5. **Export**: Download your presentation

## Technologies

- **Frontend**: React + Vite
- **AI Services**: OpenAI Whisper (Speech-to-Text), OpenAI GPT (Slide Generation)
- **Audio Processing**: Web APIs for recording and playback
- **Styling**: CSS with responsive design

## Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## API Requirements

This application requires an OpenAI API key for:
- Speech-to-text transcription (Whisper model)
- Slide content generation (GPT model)

**Note**: The API key is used client-side for demo purposes. In production, implement a backend service to secure API keys.
