/**
 * Input validation utility module for music/DJ platform
 * Provides reusable validation functions for common data fields
 */

/**
 * Validates a song title
 * @param {string} title - The song title to validate
 * @returns {object} Validation result with isValid boolean and error message if invalid
 */
function validateSongTitle(title) {
  if (typeof title !== 'string') {
    return { isValid: false, error: 'Song title must be a string' };
  }
  
  if (title.trim().length === 0) {
    return { isValid: false, error: 'Song title is required' };
  }
  
  if (title.length > 255) {
    return { isValid: false, error: 'Song title must not exceed 255 characters' };
  }
  
  return { isValid: true };
}

/**
 * Validates an artist name
 * @param {string} artist - The artist name to validate
 * @returns {object} Validation result with isValid boolean and error message if invalid
 */
function validateArtistName(artist) {
  if (typeof artist !== 'string') {
    return { isValid: false, error: 'Artist name must be a string' };
  }
  
  if (artist.trim().length === 0) {
    return { isValid: false, error: 'Artist name is required' };
  }
  
  if (artist.length > 255) {
    return { isValid: false, error: 'Artist name must not exceed 255 characters' };
  }
  
  return { isValid: true };
}

/**
 * Validates a playlist name
 * @param {string} name - The playlist name to validate
 * @returns {object} Validation result with isValid boolean and error message if invalid
 */
function validatePlaylistName(name) {
  if (typeof name !== 'string') {
    return { isValid: false, error: 'Playlist name must be a string' };
  }
  
  if (name.trim().length === 0) {
    return { isValid: false, error: 'Playlist name is required' };
  }
  
  if (name.length > 255) {
    return { isValid: false, error: 'Playlist name must not exceed 255 characters' };
  }
  
  return { isValid: true };
}

/**
 * Validates a song duration in seconds
 * @param {number} duration - The duration in seconds
 * @returns {object} Validation result with isValid boolean and error message if invalid
 */
function validateDuration(duration) {
  if (typeof duration !== 'number') {
    return { isValid: false, error: 'Duration must be a number' };
  }
  
  if (duration < 0) {
    return { isValid: false, error: 'Duration must be a positive number' };
  }
  
  return { isValid: true };
}

/**
 * Validates a song object with title and artist
 * @param {object} song - The song object to validate
 * @returns {object} Validation result with isValid boolean and error message if invalid
 */
function validateSong(song) {
  if (typeof song !== 'object' || song === null) {
    return { isValid: false, error: 'Song must be an object' };
  }
  
  const titleValidation = validateSongTitle(song.title);
  if (!titleValidation.isValid) {
    return titleValidation;
  }
  
  const artistValidation = validateArtistName(song.artist);
  if (!artistValidation.isValid) {
    return artistValidation;
  }
  
  return { isValid: true };
}

/**
 * Validates a playlist object
 * @param {object} playlist - The playlist object to validate
 * @returns {object} Validation result with isValid boolean and error message if invalid
 */
function validatePlaylist(playlist) {
  if (typeof playlist !== 'object' || playlist === null) {
    return { isValid: false, error: 'Playlist must be an object' };
  }
  
  const nameValidation = validatePlaylistName(playlist.name);
  if (!nameValidation.isValid) {
    return nameValidation;
  }
  
  if (!Array.isArray(playlist.songs)) {
    return { isValid: false, error: 'Playlist songs must be an array' };
  }
  
  return { isValid: true };
}

// Export validation functions
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    validateSongTitle,
    validateArtistName,
    validatePlaylistName,
    validateDuration,
    validateSong,
    validatePlaylist
  };
}
