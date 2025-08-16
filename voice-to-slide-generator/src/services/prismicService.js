import * as prismic from '@prismicio/client'

// Prismic repository configuration
const repositoryName = 'voice-slides' // Replace with your actual repository name
const accessToken = process.env.REACT_APP_PRISMIC_ACCESS_TOKEN // Optional, for private repos

// Create the Prismic client
const client = prismic.createClient(repositoryName, {
  accessToken,
  routes: [
    {
      type: 'presentation',
      path: '/presentation/:uid',
    },
    {
      type: 'category',
      path: '/category/:uid',
    },
  ],
})

// Presentation service functions
export const prismicService = {
  // Get all presentations
  async getAllPresentations() {
    try {
      const response = await client.getAllByType('presentation', {
        orderings: [
          { field: 'document.first_publication_date', direction: 'desc' }
        ]
      })
      return response.map(doc => ({
        id: doc.id,
        uid: doc.uid,
        title: doc.data.title,
        description: doc.data.description,
        slideCount: doc.data.slide_count,
        duration: doc.data.duration,
        transcript: doc.data.transcript,
        slides: doc.data.slides,
        audioUrl: doc.data.audio_file?.url,
        thumbnail: doc.data.thumbnail?.url,
        category: doc.data.category?.data?.name,
        tags: doc.data.tags,
        createdAt: doc.first_publication_date,
        updatedAt: doc.last_publication_date,
      }))
    } catch (error) {
      console.error('Error fetching presentations:', error)
      return []
    }
  },

  // Get presentation by UID
  async getPresentationByUID(uid) {
    try {
      const doc = await client.getByUID('presentation', uid)
      return {
        id: doc.id,
        uid: doc.uid,
        title: doc.data.title,
        description: doc.data.description,
        slideCount: doc.data.slide_count,
        duration: doc.data.duration,
        transcript: doc.data.transcript,
        slides: doc.data.slides,
        audioUrl: doc.data.audio_file?.url,
        thumbnail: doc.data.thumbnail?.url,
        category: doc.data.category?.data?.name,
        tags: doc.data.tags,
        createdAt: doc.first_publication_date,
        updatedAt: doc.last_publication_date,
      }
    } catch (error) {
      console.error('Error fetching presentation:', error)
      return null
    }
  },

  // Get featured presentations
  async getFeaturedPresentations() {
    try {
      const response = await client.getAllByType('presentation', {
        filters: [
          prismic.filter.at('my.presentation.featured', true)
        ],
        orderings: [
          { field: 'document.first_publication_date', direction: 'desc' }
        ],
        limit: 6
      })
      return response.map(doc => ({
        id: doc.id,
        uid: doc.uid,
        title: doc.data.title,
        description: doc.data.description,
        slideCount: doc.data.slide_count,
        duration: doc.data.duration,
        thumbnail: doc.data.thumbnail?.url,
        category: doc.data.category?.data?.name,
        createdAt: doc.first_publication_date,
      }))
    } catch (error) {
      console.error('Error fetching featured presentations:', error)
      return []
    }
  },

  // Search presentations
  async searchPresentations(query) {
    try {
      const response = await client.getAllByType('presentation', {
        filters: [
          prismic.filter.fulltext('document', query)
        ],
        orderings: [
          { field: 'document.first_publication_date', direction: 'desc' }
        ]
      })
      return response.map(doc => ({
        id: doc.id,
        uid: doc.uid,
        title: doc.data.title,
        description: doc.data.description,
        slideCount: doc.data.slide_count,
        duration: doc.data.duration,
        thumbnail: doc.data.thumbnail?.url,
        category: doc.data.category?.data?.name,
        createdAt: doc.first_publication_date,
      }))
    } catch (error) {
      console.error('Error searching presentations:', error)
      return []
    }
  },

  // Get categories
  async getCategories() {
    try {
      const response = await client.getAllByType('category')
      return response.map(doc => ({
        id: doc.id,
        uid: doc.uid,
        name: doc.data.name,
        description: doc.data.description,
        color: doc.data.color,
        icon: doc.data.icon,
      }))
    } catch (error) {
      console.error('Error fetching categories:', error)
      return []
    }
  },

  // Create/Update presentation (would typically be done via Prismic API or webhook)
  async savePresentation(presentationData) {
    // This would typically be handled by a backend service
    // that creates documents in Prismic via their API
    console.log('Saving presentation to Prismic:', presentationData)
    
    // For demo purposes, we'll simulate saving to local storage
    // In a real app, this would make an API call to your backend
    const presentations = JSON.parse(localStorage.getItem('presentations') || '[]')
    const newPresentation = {
      id: Date.now().toString(),
      uid: presentationData.title.toLowerCase().replace(/\s+/g, '-'),
      ...presentationData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    presentations.unshift(newPresentation)
    localStorage.setItem('presentations', JSON.stringify(presentations))
    
    return newPresentation
  },

  // Get presentations from local storage (fallback for demo)
  getLocalPresentations() {
    try {
      return JSON.parse(localStorage.getItem('presentations') || '[]')
    } catch (error) {
      console.error('Error getting local presentations:', error)
      return []
    }
  },

  // Preview API for draft content
  async getPreviewData(token, documentId) {
    try {
      const doc = await client.getByID(documentId, { ref: token })
      return doc
    } catch (error) {
      console.error('Error fetching preview data:', error)
      return null
    }
  }
}

export default prismicService
