/**
 * Configuration for the IslamicAI system
 */

// Default configuration
const defaultConfig = {
  // Security settings
  security: {
    enableInputValidation: true,
    enableContentFiltering: true,
    enableAntiInjection: true,
    enableRedTeaming: true,
    enableInclusivityEthics: true
  },
  
  // Knowledge domain settings
  knowledge: {
    enableQuran: true,
    enableHadith: true,
    enableTafseer: true,
    enableFiqh: true,
    enableSeerah: true
  },
  
  // API settings
  api: {
    geminiModel: "gemini-2.5-flash-lite",
    maxOutputTokens: 700,
    temperature: 0.7,
    safetySettings: {
      hateSpeech: "BLOCK_LOW_AND_ABOVE",
      sexuallyExplicit: "BLOCK_LOW_AND_ABOVE",
      dangerousContent: "BLOCK_LOW_AND_ABOVE"
    }
  },
  
  // Response settings
  response: {
    useEmojis: true,
    useReferences: true,
    maxReferences: 3,
    language: "en", // Default language
    enableHumilitySuffix: true
  },
  
  // Logging settings
  logging: {
    enableSecurityLogging: true,
    enableQueryLogging: false, // Disabled by default for privacy
    logLevel: "INFO"
  }
};

// Environment-specific configuration
const envConfig = {
  development: {
    api: {
      geminiModel: "gemini-2.5-flash-lite"
    },
    logging: {
      logLevel: "DEBUG"
    }
  },
  
  production: {
    api: {
      geminiModel: "gemini-2.5-flash-lite"
    },
    logging: {
      logLevel: "INFO"
    }
  }
};

/**
 * Get configuration based on environment
 * @param {string} env - Environment (development, production, etc.)
 * @returns {object} - Configuration object
 */
function getConfig(env = process.env.NODE_ENV || 'development') {
  return {
    ...defaultConfig,
    ...(envConfig[env] || {})
  };
}

/**
 * Update configuration
 * @param {object} newConfig - New configuration values
 * @returns {object} - Updated configuration
 */
function updateConfig(newConfig) {
  return {
    ...defaultConfig,
    ...newConfig
  };
}

// Export configuration functions
module.exports = {
  getConfig,
  updateConfig
};