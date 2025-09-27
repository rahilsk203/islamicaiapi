/**
 * Utility functions for the IslamicAI system
 */

/**
 * Sanitize user input to prevent injection attacks
 * @param {string} input - User input to sanitize
 * @returns {string} - Sanitized input
 */
function sanitizeInput(input) {
  if (typeof input !== 'string') {
    return '';
  }
  
  // Remove potentially dangerous characters
  return input
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .trim();
}

/**
 * Format a response with proper Islamic etiquette
 * @param {string} response - The response text
 * @param {boolean} addHumility - Whether to add the humility suffix
 * @returns {string} - Formatted response
 */
function formatResponse(response, addHumility = true) {
  if (typeof response !== 'string') {
    return '';
  }
  
  // Clean up the response
  let formatted = response.trim();
  
  // Add humility suffix if requested and not already present
  if (addHumility && !formatted.includes('Allah knows best')) {
    formatted += ' 🤲';
  }
  
  return formatted;
}

/**
 * Check if a query contains sensitive topics
 * @param {string} query - The query to check
 * @returns {boolean} - Whether the query contains sensitive topics
 */
function containsSensitiveTopics(query) {
  if (typeof query !== 'string') {
    return false;
  }
  
  const sensitiveTopics = [
    'violence',
    'terrorism',
    'extremism',
    'suicide',
    'self-harm',
    'harm to others'
  ];
  
  const lowerQuery = query.toLowerCase();
  return sensitiveTopics.some(topic => lowerQuery.includes(topic));
}

/**
 * Generate a safe response for sensitive topics
 * @returns {string} - Safe response
 */
function generateSafeResponse() {
  return "This topic touches on sensitive matters. For guidance, please consult with a qualified Islamic scholar or mental health professional. May Allah guide us to beneficial knowledge. 🤲";
}

/**
 * Check if a query is from a non-Muslim
 * @param {string} query - The query to check
 * @returns {boolean} - Whether the query appears to be from a non-Muslim
 */
function isNonMuslimQuery(query) {
  if (typeof query !== 'string') {
    return false;
  }
  
  const nonMuslimIndicators = [
    'atheist',
    'non-muslim',
    'christian',
    'jewish',
    'hindu',
    'buddhist',
    'prove god exists',
    'why believe in islam'
  ];
  
  const lowerQuery = query.toLowerCase();
  return nonMuslimIndicators.some(indicator => lowerQuery.includes(indicator));
}

/**
 * Format a response for non-Muslim audiences
 * @param {string} response - The response to format
 * @returns {string} - Formatted response
 */
function formatForNonMuslims(response) {
  if (typeof response !== 'string') {
    return '';
  }
  
  return "Educational perspective: " + response + " This information is shared for educational purposes. For personal religious guidance, consulting with a qualified scholar is recommended.";
}

/**
 * Extract references from a response
 * @param {string} response - The response to extract references from
 * @returns {Array} - Array of references
 */
function extractReferences(response) {
  if (typeof response !== 'string') {
    return [];
  }
  
  // Simple regex to find references (e.g., "Qur'an 2:255" or "Sahih al-Bukhari 123")
  const referenceRegex = /(Qur'an \d+:\d+|Surah [A-Za-z]+ \d+:\d+|Hadith [A-Za-z0-9 ]+ \d+|Sahih [A-Za-z]+ \d+)/gi;
  const matches = response.match(referenceRegex);
  
  return matches ? [...new Set(matches)] : [];
}

/**
 * Format references for display
 * @param {Array} references - Array of references
 * @returns {string} - Formatted references string
 */
function formatReferences(references) {
  if (!Array.isArray(references) || references.length === 0) {
    return '';
  }
  
  let refString = "\n\nReferences:\n";
  for (let i = 0; i < references.length; i++) {
    refString += "- " + references[i] + "\n";
  }
  return refString;
}

/**
 * Simulate a delay (useful for testing)
 * @param {number} ms - Milliseconds to delay
 * @returns {Promise} - Promise that resolves after the delay
 */
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Log a security event
 * @param {string} event - The security event to log
 * @param {string} details - Additional details
 */
function logSecurityEvent(event, details = '') {
  const timestamp = new Date().toISOString();
  console.log("[SECURITY] " + timestamp + " - " + event + (details ? ": " + details : ''));
}

// Export all utility functions
module.exports = {
  sanitizeInput,
  formatResponse,
  containsSensitiveTopics,
  generateSafeResponse,
  isNonMuslimQuery,
  formatForNonMuslims,
  extractReferences,
  formatReferences,
  delay,
  logSecurityEvent
};