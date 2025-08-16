import React from 'react'
import PresentationCard from './PresentationCard'

const HomeView = ({ presentations, onPlayPresentation, onCardClick }) => {
  // Sample data for demonstration - in real app this would come from Prismic
  const recentPresentations = presentations?.slice(0, 6) || []
  const featuredPresentations = presentations?.slice(0, 4) || []
  
  const gradients = [
    'linear-gradient(135deg, #1db954, #1ed760, #11a84a)',
    'linear-gradient(135deg, #ff6b6b, #ee5a24, #ea2027)',
    'linear-gradient(135deg, #4834d4, #686de0, #30336b)',
    'linear-gradient(135deg, #f39c12, #e67e22, #d35400)',
    'linear-gradient(135deg, #9b59b6, #8e44ad, #663399)',
    'linear-gradient(135deg, #1abc9c, #16a085, #0e6b5d)'
  ]

  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Good morning'
    if (hour < 18) return 'Good afternoon'
    return 'Good evening'
  }

  return (
    <div className="spotify-content">
      <div className="content-header">
        <h1 className="content-title">{getGreeting()}</h1>
        <p className="content-subtitle">Ready to create your next presentation?</p>
      </div>

      {/* Quick Actions */}
      <div style={{ marginBottom: '48px' }}>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '16px',
          marginBottom: '32px'
        }}>
          <div style={{
            background: 'linear-gradient(135deg, #1db954, #1ed760)',
            borderRadius: '8px',
            padding: '24px',
            cursor: 'pointer',
            transition: 'transform 0.2s ease',
            color: 'white'
          }}
          onMouseEnter={(e) => e.target.style.transform = 'scale(1.02)'}
          onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
          >
            <h3 style={{ fontSize: '18px', marginBottom: '8px' }}>Create New Presentation</h3>
            <p style={{ opacity: 0.9, fontSize: '14px' }}>Record your voice and generate slides instantly</p>
          </div>
          
          <div style={{
            background: 'var(--spotify-light-gray)',
            borderRadius: '8px',
            padding: '24px',
            cursor: 'pointer',
            transition: 'transform 0.2s ease',
            border: '1px solid var(--spotify-border)'
          }}
          onMouseEnter={(e) => e.target.style.transform = 'scale(1.02)'}
          onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
          >
            <h3 style={{ fontSize: '18px', marginBottom: '8px', color: 'var(--spotify-text-primary)' }}>
              Browse Templates
            </h3>
            <p style={{ color: 'var(--spotify-text-secondary)', fontSize: '14px' }}>
              Start with pre-designed presentation templates
            </p>
          </div>
        </div>
      </div>

      {/* Recently Generated */}
      {recentPresentations.length > 0 && (
        <section style={{ marginBottom: '48px' }}>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            marginBottom: '24px' 
          }}>
            <h2 style={{ 
              fontSize: '24px', 
              fontWeight: 'bold', 
              color: 'var(--spotify-text-primary)' 
            }}>
              Recently generated
            </h2>
            <button style={{
              background: 'none',
              border: 'none',
              color: 'var(--spotify-text-secondary)',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: 'bold'
            }}>
              Show all
            </button>
          </div>
          
          <div className="cards-grid">
            {recentPresentations.map((presentation, index) => (
              <PresentationCard
                key={presentation.id || index}
                presentation={presentation}
                onPlay={onPlayPresentation}
                onCardClick={onCardClick}
                gradient={gradients[index % gradients.length]}
              />
            ))}
          </div>
        </section>
      )}

      {/* Featured Content */}
      <section style={{ marginBottom: '48px' }}>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          marginBottom: '24px' 
        }}>
          <h2 style={{ 
            fontSize: '24px', 
            fontWeight: 'bold', 
            color: 'var(--spotify-text-primary)' 
          }}>
            Made for you
          </h2>
        </div>
        
        <div className="cards-grid">
          {/* Sample featured presentations */}
          <PresentationCard
            presentation={{
              id: 'featured-1',
              title: 'Business Pitch Template',
              description: 'Perfect for startup presentations',
              slideCount: 12,
              createdAt: new Date().toISOString()
            }}
            onPlay={onPlayPresentation}
            onCardClick={onCardClick}
            gradient="linear-gradient(135deg, #667eea, #764ba2)"
          />
          
          <PresentationCard
            presentation={{
              id: 'featured-2',
              title: 'Educational Slides',
              description: 'Great for teaching and training',
              slideCount: 8,
              createdAt: new Date().toISOString()
            }}
            onPlay={onPlayPresentation}
            onCardClick={onCardClick}
            gradient="linear-gradient(135deg, #f093fb, #f5576c)"
          />
          
          <PresentationCard
            presentation={{
              id: 'featured-3',
              title: 'Project Report',
              description: 'Professional project presentations',
              slideCount: 15,
              createdAt: new Date().toISOString()
            }}
            onPlay={onPlayPresentation}
            onCardClick={onCardClick}
            gradient="linear-gradient(135deg, #4facfe, #00f2fe)"
          />
          
          <PresentationCard
            presentation={{
              id: 'featured-4',
              title: 'Creative Portfolio',
              description: 'Showcase your creative work',
              slideCount: 10,
              createdAt: new Date().toISOString()
            }}
            onPlay={onPlayPresentation}
            onCardClick={onCardClick}
            gradient="linear-gradient(135deg, #43e97b, #38f9d7)"
          />
        </div>
      </section>

      {/* Empty State */}
      {recentPresentations.length === 0 && (
        <div style={{
          textAlign: 'center',
          padding: '80px 20px',
          color: 'var(--spotify-text-secondary)'
        }}>
          <div style={{ fontSize: '48px', marginBottom: '24px' }}>🎤</div>
          <h3 style={{ 
            fontSize: '24px', 
            marginBottom: '16px', 
            color: 'var(--spotify-text-primary)' 
          }}>
            Start creating presentations
          </h3>
          <p style={{ fontSize: '16px', marginBottom: '32px' }}>
            Record your voice and let AI generate beautiful slides for you
          </p>
          <button style={{
            background: 'var(--spotify-green)',
            color: 'var(--spotify-black)',
            border: 'none',
            padding: '12px 32px',
            borderRadius: '24px',
            fontSize: '16px',
            fontWeight: 'bold',
            cursor: 'pointer',
            transition: 'all 0.2s ease'
          }}
          onMouseEnter={(e) => e.target.style.background = 'var(--spotify-green-hover)'}
          onMouseLeave={(e) => e.target.style.background = 'var(--spotify-green)'}
          >
            Create your first presentation
          </button>
        </div>
      )}
    </div>
  )
}

export default HomeView
