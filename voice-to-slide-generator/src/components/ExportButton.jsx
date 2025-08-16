import React from 'react'

const ExportButton = ({ slides }) => {
  
  const generateHTMLPresentation = () => {
    const html = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${slides[0]?.title || 'Voice-Generated Presentation'}</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
            background: #f5f5f5;
            color: #333;
            line-height: 1.6;
        }
        
        .presentation-container {
            max-width: 1000px;
            margin: 0 auto;
            padding: 20px;
        }
        
        .slide {
            background: white;
            border-radius: 12px;
            padding: 60px;
            margin: 40px 0;
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
            min-height: 600px;
            display: flex;
            flex-direction: column;
            page-break-after: always;
        }
        
        .slide.title-slide {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            text-align: center;
            justify-content: center;
        }
        
        .slide.conclusion-slide {
            background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
            color: white;
            text-align: center;
            justify-content: center;
        }
        
        .slide h1 {
            font-size: 3rem;
            margin-bottom: 30px;
            font-weight: 700;
        }
        
        .slide h2 {
            font-size: 2.5rem;
            margin-bottom: 40px;
            font-weight: 600;
        }
        
        .slide-content {
            font-size: 1.4rem;
            line-height: 1.8;
        }
        
        .slide-content ul {
            list-style: none;
            padding: 0;
        }
        
        .slide-content li {
            margin: 20px 0;
            padding-left: 30px;
            position: relative;
        }
        
        .slide-content li:before {
            content: "•";
            color: #667eea;
            font-weight: bold;
            position: absolute;
            left: 0;
            font-size: 1.5rem;
        }
        
        .title-slide .slide-content li:before {
            color: white;
        }
        
        .conclusion-slide .slide-content li:before {
            color: white;
        }
        
        .speaker-notes {
            background: #f8f9fa;
            border-left: 4px solid #667eea;
            padding: 20px;
            margin-top: 30px;
            border-radius: 0 8px 8px 0;
            font-size: 1rem;
            color: #666;
        }
        
        .speaker-notes h4 {
            color: #667eea;
            margin-bottom: 10px;
            font-size: 1.1rem;
        }
        
        .slide-number {
            position: absolute;
            top: 20px;
            right: 30px;
            background: rgba(0, 0, 0, 0.1);
            padding: 8px 16px;
            border-radius: 20px;
            font-size: 0.9rem;
            font-weight: 500;
        }
        
        .title-slide .slide-number,
        .conclusion-slide .slide-number {
            background: rgba(255, 255, 255, 0.2);
            color: white;
        }
        
        .presentation-header {
            text-align: center;
            margin-bottom: 40px;
            padding: 30px;
            background: white;
            border-radius: 12px;
            box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
        }
        
        .presentation-header h1 {
            color: #333;
            margin-bottom: 10px;
        }
        
        .presentation-header p {
            color: #666;
            font-size: 1.1rem;
        }
        
        @media print {
            body {
                background: white;
            }
            
            .presentation-header {
                box-shadow: none;
                border: 1px solid #ddd;
            }
            
            .slide {
                box-shadow: none;
                border: 1px solid #ddd;
                margin: 20px 0;
            }
        }
        
        @media (max-width: 768px) {
            .presentation-container {
                padding: 10px;
            }
            
            .slide {
                padding: 30px 20px;
                margin: 20px 0;
            }
            
            .slide h1 {
                font-size: 2rem;
            }
            
            .slide h2 {
                font-size: 1.8rem;
            }
            
            .slide-content {
                font-size: 1.1rem;
            }
        }
    </style>
</head>
<body>
    <div class="presentation-container">
        <div class="presentation-header">
            <h1>${slides[0]?.title || 'Voice-Generated Presentation'}</h1>
            <p>Generated from voice input • ${slides.length} slides • ${new Date().toLocaleDateString()}</p>
        </div>
        
        ${slides.map((slide, index) => `
            <div class="slide ${slide.type === 'title' ? 'title-slide' : slide.type === 'conclusion' ? 'conclusion-slide' : ''}">
                <div class="slide-number">${index + 1} / ${slides.length}</div>
                ${slide.type === 'title' ? 
                    `<h1>${slide.title}</h1>` : 
                    `<h2>${slide.title}</h2>`
                }
                <div class="slide-content">
                    ${formatSlideContent(slide.content)}
                </div>
                ${slide.speakerNotes ? `
                    <div class="speaker-notes">
                        <h4>Speaker Notes</h4>
                        <p>${slide.speakerNotes}</p>
                    </div>
                ` : ''}
            </div>
        `).join('')}
    </div>
    
    <script>
        // Add some interactivity for the exported presentation
        document.addEventListener('keydown', function(e) {
            const slides = document.querySelectorAll('.slide');
            let currentSlide = 0;
            
            // Find current slide in viewport
            slides.forEach((slide, index) => {
                const rect = slide.getBoundingClientRect();
                if (rect.top >= 0 && rect.top < window.innerHeight / 2) {
                    currentSlide = index;
                }
            });
            
            if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
                if (currentSlide < slides.length - 1) {
                    slides[currentSlide + 1].scrollIntoView({ behavior: 'smooth' });
                }
            } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
                if (currentSlide > 0) {
                    slides[currentSlide - 1].scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
        
        // Print functionality
        document.addEventListener('keydown', function(e) {
            if (e.ctrlKey && e.key === 'p') {
                window.print();
            }
        });
    </script>
</body>
</html>`

    return html
  }

  const formatSlideContent = (content) => {
    if (!content) return ''
    
    const lines = content.split('\n').filter(line => line.trim())
    
    if (lines.some(line => line.trim().startsWith('•'))) {
      // Format as bullet list
      const listItems = lines
        .map(line => line.trim().startsWith('•') ? line.trim().substring(1).trim() : line.trim())
        .filter(line => line)
        .map(line => `<li>${line}</li>`)
        .join('')
      
      return `<ul>${listItems}</ul>`
    } else {
      // Format as paragraphs
      return lines
        .map(line => `<p>${line.trim()}</p>`)
        .join('')
    }
  }

  const downloadHTML = () => {
    const htmlContent = generateHTMLPresentation()
    const blob = new Blob([htmlContent], { type: 'text/html' })
    const url = URL.createObjectURL(blob)
    
    const link = document.createElement('a')
    link.href = url
    link.download = `${slides[0]?.title?.replace(/[^a-z0-9]/gi, '_') || 'presentation'}_${Date.now()}.html`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    
    URL.revokeObjectURL(url)
  }

  const openPreview = () => {
    const htmlContent = generateHTMLPresentation()
    const newWindow = window.open('', '_blank')
    newWindow.document.write(htmlContent)
    newWindow.document.close()
  }

  if (!slides || slides.length === 0) {
    return null
  }

  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{ marginBottom: '20px' }}>
        <h4 style={{ marginBottom: '10px', color: '#333' }}>Export Your Presentation</h4>
        <p style={{ color: '#666', fontSize: '14px' }}>
          Download as HTML file or preview in new window
        </p>
      </div>
      
      <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
        <button 
          className="button" 
          onClick={downloadHTML}
          style={{ 
            background: '#28a745',
            fontSize: '16px',
            padding: '12px 24px'
          }}
        >
          📥 Download HTML
        </button>
        
        <button 
          className="button" 
          onClick={openPreview}
          style={{ 
            background: '#17a2b8',
            fontSize: '16px',
            padding: '12px 24px'
          }}
        >
          👁️ Preview
        </button>
      </div>
      
      <div style={{ 
        marginTop: '15px', 
        fontSize: '12px', 
        color: '#888',
        maxWidth: '400px',
        margin: '15px auto 0'
      }}>
        <p>✓ Self-contained HTML file</p>
        <p>✓ Includes all slides and speaker notes</p>
        <p>✓ Keyboard navigation (arrow keys)</p>
        <p>✓ Print-friendly layout</p>
      </div>
    </div>
  )
}

export default ExportButton
