#!/usr/bin/env node

/**
 * CLI interface for the IslamicAI system
 */

const { IslamicAI } = require('./islamicAI');
const { IslamicAIAPI } = require('./api');
const readline = require('readline');

// Create readline interface
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Get API key from environment variable
const apiKey = process.env.GEMINI_API_KEY;

// Initialize IslamicAI
const islamicAI = new IslamicAI();

// Initialize API if key is available
let api = null;
if (apiKey) {
  api = new IslamicAIAPI(apiKey);
}

// Display welcome message
console.log('﷽');
console.log('Welcome to IslamicAI - Advanced Islamic Scholar AI');
console.log('Ultra-Secured, Intelligent & Debate-Proof Edition');
console.log('--------------------------------------------------');
console.log(`Identity: ${islamicAI.getIdentity().name} ${islamicAI.getIdentity().version}`);
console.log('Type "exit" or "quit" to end the session');
console.log('');

// Function to process user input
async function processUserInput(input) {
  if (input.toLowerCase() === 'exit' || input.toLowerCase() === 'quit') {
    console.log('May Allah bless your journey. Wassalam! 🤲');
    rl.close();
    return;
  }

  if (input.trim() === '') {
    promptUser();
    return;
  }

  try {
    console.log('Processing your query...');
    
    // If we have an API key, use the actual API
    if (api) {
      const response = await api.generateContent(input);
      console.log('\nAnswer:');
      console.log(response);
    } else {
      // Otherwise, use the simulated response
      const response = await islamicAI.processQuery(input);
      console.log('\nAnswer:');
      console.log(response);
    }
    
    console.log('');
  } catch (error) {
    console.error('Error:', error.message);
    console.log('');
  }

  promptUser();
}

// Function to prompt the user for input
function promptUser() {
  rl.question('Your Question: ', processUserInput);
}

// Display API status
if (apiKey) {
  console.log('✅ Gemini API key detected');
  console.log('');
} else {
  console.log('⚠️  No Gemini API key found. Using simulated responses.');
  console.log('   To use the full API, set the GEMINI_API_KEY environment variable.');
  console.log('');
}

// Start the CLI
promptUser();

// Handle Ctrl+C
process.on('SIGINT', () => {
  console.log('\nMay Allah bless your journey. Wassalam! 🤲');
  rl.close();
});