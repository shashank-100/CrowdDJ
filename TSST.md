# TSST Document - DJ/Music Streaming Platform

## 1. Project Overview

This is a Node.js/JavaScript web application for a DJ/music streaming platform with a React-based frontend. The application provides client-side components for displaying now playing tracks, playlists, search functionality, and user ratings, with a modular architecture separating client initialization, base utilities, and React components.

**Key Features:**
- Now Playing track display with real-time updates
- Playlist management and browsing
- Track search functionality
- User rating system for tracks
- Modular React component architecture
- RESTful API for backend operations

## 2. Architecture Summary

### Repository Structure

```
/tmp/repopilot_clone_yrc5wo7z/
├── src/
│   ├── index.js                 # Application entry point
│   ├── client.js                # Client initialization
│   ├── components/              # React components
│   │   ├── NowPlaying.js       # Now playing track display
│   │   ├── Playlist.js         # Playlist management
│   │   ├── Search.js           # Search functionality
│   │   └── UserRating.js       # User rating component
│   └── utils/                   # Base utilities
│       ├── api.js              # API utilities
│       └── helpers.js          # Helper functions
├── public/
│   ├── index.html              # HTML entry point
│   └── assets/                 # Static assets
├── package.json                # Project dependencies and scripts
├── webpack.config.js           # Webpack configuration
├── .babelrc                    # Babel configuration
├── .eslintrc                   # ESLint configuration
└── README.md                   # Project documentation
```

### Key Files and Components

#### Configuration Files
- **package.json**: Defines project metadata, dependencies, and build scripts
- **webpack.config.js**: Webpack bundler configuration for development and production builds
- **.babelrc**: Babel transpiler configuration for JavaScript compatibility
- **.eslintrc**: ESLint configuration for code quality and style

#### Entry Points
- **src/index.js**: Main application entry point
- **src/client.js**: Client-side initialization and setup

#### React Components (src/components/)
- **NowPlaying.js**: Displays currently playing track information
- **Playlist.js**: Manages and displays playlist functionality
- **Search.js**: Provides search interface for tracks and playlists
- **UserRating.js**: Handles user rating functionality

#### Utilities (src/utils/)
- **api.js**: API communication utilities
- **helpers.js**: Common helper functions

### Static Assets
- **public/index.html**: HTML entry point for the application
- **public/assets/**: Static assets (images, fonts, etc.)

### Modular Design
The application follows a modular architecture with clear separation of concerns:

1. **Client Initialization** (src/client.js): Handles application startup and configuration
2. **React Components** (src/components/): Reusable UI components for different features
3. **Utilities** (src/utils/): Shared utility functions and API communication

### Tech Stack

#### Core Technologies
- **Runtime**: Node.js
- **Language**: JavaScript (ES6+)
- **Frontend Framework**: React
- **Module Bundler**: Webpack
- **Transpiler**: Babel
- **Code Quality**: ESLint

#### Build and Development
- Webpack bundles the application for production
- Babel transpiles modern JavaScript to compatible versions
- ESLint ensures code quality and consistency

#### Key Dependencies
- React: UI framework for building interactive components
- Webpack: Module bundler for bundling application code
- Babel: JavaScript transpiler for ES6+ compatibility
- ESLint: Code quality and style enforcement tool

## 3. Data Models

### Track Model
```javascript
{
  id: string,              // Unique track identifier
  title: string,           // Track title
  artist: string,          // Artist name
  album: string,           // Album name
  duration: number,        // Duration in seconds
  genre: string,           // Music genre
  releaseDate: string,     // ISO 8601 date format
  coverArt: string,        // URL to cover art image
  isPlaying: boolean,      // Current playback status
  rating: number           // User rating (0-5)
}
```

### Playlist Model
```javascript
{
  id: string,              // Unique playlist identifier
  name: string,            // Playlist name
  description: string,     // Playlist description
  tracks: Track[],         // Array of Track objects
  createdAt: string,       // ISO 8601 creation timestamp
  updatedAt: string,       // ISO 8601 last update timestamp
  isPublic: boolean,       // Public/private visibility
  owner: string            // User ID of playlist owner
}
```

### User Model
```javascript
{
  id: string,              // Unique user identifier
  username: string,        // User's display name
  email: string,           // User's email address
  preferences: {
    theme: string,         // UI theme preference
    autoplay: boolean,     // Autoplay next track
    volume: number         // Default volume level (0-100)
  },
  ratings: Map<string, number>,  // Track ID to rating mapping
  playlists: string[],     // Array of playlist IDs
  createdAt: string        // ISO 8601 account creation timestamp
}
```

## 4. API Routes

### Track Endpoints
- `GET /api/tracks` - Retrieve all available tracks
- `GET /api/tracks/:id` - Get specific track details
- `GET /api/tracks/search?q=query` - Search tracks by title or artist
- `POST /api/tracks` - Create new track (admin only)
- `PUT /api/tracks/:id` - Update track metadata
- `DELETE /api/tracks/:id` - Delete track (admin only)

### Playlist Endpoints
- `GET /api/playlists` - Retrieve all playlists
- `GET /api/playlists/:id` - Get specific playlist details
- `POST /api/playlists` - Create new playlist
- `PUT /api/playlists/:id` - Update playlist
- `DELETE /api/playlists/:id` - Delete playlist
- `POST /api/playlists/:id/tracks` - Add track to playlist
