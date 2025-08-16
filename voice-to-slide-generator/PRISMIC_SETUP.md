# Prismic CMS Setup Guide

This document outlines the Prismic content types and configuration needed for the Voice-to-Slide Generator Spotify-inspired app.

## Prerequisites

1. Create a Prismic account at [prismic.io](https://prismic.io)
2. Create a new repository named `voice-slides` (or update the repository name in `src/services/prismicService.js`)
3. Set up your environment variables

## Environment Variables

Create a `.env` file in the root directory with:

```env
REACT_APP_PRISMIC_ACCESS_TOKEN=your_access_token_here
```

## Content Types to Create

### 1. Presentation Content Type

**API ID:** `presentation`

**Fields:**

| Field Name | API ID | Field Type | Options |
|------------|--------|------------|---------|
| Title | `title` | Key Text | Required |
| Description | `description` | Rich Text | |
| Slide Count | `slide_count` | Number | |
| Duration | `duration` | Number | (in seconds) |
| Transcript | `transcript` | Rich Text | |
| Slides | `slides` | Group | Repeatable |
| - Slide Title | `slide_title` | Key Text | |
| - Slide Content | `slide_content` | Rich Text | |
| - Speaker Notes | `speaker_notes` | Rich Text | |
| - Slide Type | `slide_type` | Select | Options: title, content, conclusion |
| Audio File | `audio_file` | Link to Media | |
| Thumbnail | `thumbnail` | Image | |
| Category | `category` | Content Relationship | Link to Category |
| Tags | `tags` | Key Text | Repeatable |
| Featured | `featured` | Boolean | |
| Gradient Colors | `gradient_colors` | Group | |
| - Start Color | `start_color` | Key Text | |
| - End Color | `end_color` | Key Text | |

### 2. Category Content Type

**API ID:** `category`

**Fields:**

| Field Name | API ID | Field Type | Options |
|------------|--------|------------|---------|
| Name | `name` | Key Text | Required |
| Description | `description` | Rich Text | |
| Color | `color` | Key Text | (hex color code) |
| Icon | `icon` | Key Text | (icon name or emoji) |
| Featured | `featured` | Boolean | |

### 3. User Profile Content Type (Optional)

**API ID:** `user_profile`

**Fields:**

| Field Name | API ID | Field Type | Options |
|------------|--------|------------|---------|
| Username | `username` | Key Text | Required |
| Display Name | `display_name` | Key Text | |
| Avatar | `avatar` | Image | |
| Bio | `bio` | Rich Text | |
| Preferences | `preferences` | Group | |
| - Theme | `theme` | Select | Options: dark, light |
| - Auto Play | `auto_play` | Boolean | |
| - Default Volume | `default_volume` | Number | |

## Prismic Slice Machine Setup (Optional)

For more advanced layouts, you can use Prismic's Slice Machine:

1. Install Slice Machine CLI: `npm install -g @slicemachine/cli`
2. Initialize Slice Machine: `slicemachine init`
3. Create custom slices for presentation layouts

## Sample Content Structure

### Sample Presentation Document

```json
{
  "title": "Marketing Strategy 2024",
  "description": "Comprehensive marketing plan for the upcoming year",
  "slide_count": 15,
  "duration": 900,
  "transcript": "Welcome to our marketing strategy presentation...",
  "slides": [
    {
      "slide_title": "Marketing Strategy 2024",
      "slide_content": "Our comprehensive plan for growth",
      "speaker_notes": "Start with enthusiasm and overview",
      "slide_type": "title"
    },
    {
      "slide_title": "Market Analysis",
      "slide_content": "• Current market trends\n• Competitor analysis\n• Opportunities",
      "speaker_notes": "Discuss each point in detail",
      "slide_type": "content"
    }
  ],
  "category": {
    "link_type": "Document",
    "id": "category_id_here"
  },
  "tags": ["marketing", "strategy", "2024"],
  "featured": true,
  "gradient_colors": {
    "start_color": "#667eea",
    "end_color": "#764ba2"
  }
}
```

### Sample Category Document

```json
{
  "name": "Business",
  "description": "Business presentations and corporate content",
  "color": "#1db954",
  "icon": "💼",
  "featured": true
}
```

## API Integration

The app uses the Prismic JavaScript SDK to fetch content. Key integration points:

1. **Home View**: Fetches featured presentations and recent content
2. **Search**: Uses Prismic's full-text search capabilities
3. **Categories**: Organizes presentations by type
4. **Content Management**: Allows content creators to manage presentations through Prismic's interface

## Webhooks (Optional)

Set up webhooks in Prismic to trigger updates when content changes:

1. Go to Settings > Webhooks in your Prismic repository
2. Add webhook URL pointing to your backend
3. Configure triggers for content updates

## Preview Mode

The app supports Prismic's preview mode for draft content:

1. Configure preview URLs in Prismic settings
2. Use the preview API to fetch draft content
3. Implement preview toolbar for content editors

## Content Workflow

1. **Content Creation**: Use Prismic interface to create presentations
2. **Draft Review**: Preview content before publishing
3. **Publishing**: Publish content to make it live
4. **Updates**: Edit and republish as needed

## Best Practices

1. **Image Optimization**: Use Prismic's image API for responsive images
2. **SEO**: Leverage Prismic's SEO fields for better search visibility
3. **Localization**: Use Prismic's multi-language features if needed
4. **Performance**: Implement caching strategies for frequently accessed content
5. **Security**: Use access tokens for private repositories

## Troubleshooting

### Common Issues

1. **CORS Errors**: Ensure your domain is whitelisted in Prismic settings
2. **Access Token**: Verify your access token is correct and has proper permissions
3. **Content Type Mismatch**: Ensure API IDs match between Prismic and your code
4. **Rate Limits**: Implement proper caching to avoid API rate limits

### Debug Mode

Enable debug mode in development:

```javascript
const client = prismic.createClient(repositoryName, {
  accessToken,
  fetch: (url, options) => {
    console.log('Prismic API call:', url)
    return fetch(url, options)
  }
})
```

## Migration from Local Storage

If you have existing presentations in local storage, create a migration script:

```javascript
// Migration utility (run once)
const migrateLocalToPrismic = async () => {
  const localPresentations = JSON.parse(localStorage.getItem('presentations') || '[]')
  
  for (const presentation of localPresentations) {
    // Create Prismic document via API
    // This would typically be done through a backend service
    console.log('Migrating:', presentation.title)
  }
}
```

This setup provides a robust content management system that scales with your application while maintaining the Spotify-inspired user experience.
