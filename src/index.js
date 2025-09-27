/**
 * Main entry point for the IslamicAI system
 */

const { IslamicAI } = require('./islamicAI');
const { IslamicAIAPI } = require('./api');
const { getConfig } = require('./config');

// Export the main classes and functions
module.exports = {
  IslamicAI,
  IslamicAIAPI,
  getConfig
};

// If this file is run directly, start the CLI
if (require.main === module) {
  require('./cli');
}