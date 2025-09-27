// Import our IslamicAI implementation
import { IslamicAI } from './src/islamicAI.js';
import { IslamicAIAPI } from './src/api.js';

// Initialize IslamicAI
const islamicAI = new IslamicAI();

addEventListener('fetch', event => {
  event.respondWith(handleRequest(event.request));
});

async function handleRequest(request) {
  // Handle CORS preflight requests
  if (request.method === 'OPTIONS') {
    return handleOptions(request);
  }
  
  // Parse the request body
  let requestBody;
  try {
    requestBody = await request.json();
  } catch (error) {
    return new Response('Invalid JSON in request body', { status: 400 });
  }
  
  // Expect JSON POST with { userQuery: "..." }
  const { userQuery } = requestBody;
  if (!userQuery) {
    return new Response('Missing userQuery in request body', { status: 400 });
  }

  try {
    // If we have a GEMINI_API_KEY, use the actual API with Islamic security layers
    if (typeof GEMINI_API_KEY !== 'undefined' && GEMINI_API_KEY) {
      const api = new IslamicAIAPI(GEMINI_API_KEY);
      const response = await api.generateContent(userQuery);
      
      return new Response(response, {
        headers: { 
          'Content-Type': 'text/plain',
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type'
        }
      });
    } else {
      // Otherwise, use the simulated response with IslamicAI security layers
      const response = await islamicAI.processQuery(userQuery);
      
      return new Response(response, {
        headers: { 
          'Content-Type': 'text/plain',
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type'
        }
      });
    }
  } catch (error) {
    console.error('Error processing request:', error);
    
    return new Response('Internal server error', { 
      status: 500,
      headers: { 
        'Content-Type': 'text/plain',
        'Access-Control-Allow-Origin': '*'
      }
    });
  }
}

function handleOptions(request) {
  return new Response(null, {
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Max-Age': '86400',
    }
  });
}