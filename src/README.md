# IslamicAI Core Implementation

This directory contains the core implementation of the Advanced Islamic Scholar AI (IslamicAI Ultra-Secured, Intelligent & Debate-Proof Edition).

## Directory Structure

```
src/
├── index.js          # Main entry point
├── cli.js            # Command-line interface
├── islamicAI.js      # Core IslamicAI class with security layers
├── api.js            # Gemini API integration
├── config.js         # Configuration management
├── constants.js      # System constants
├── utils.js          # Utility functions
├── test.js           # Unit tests
└── integration-test.js # Integration tests
```

## Core Components

### 1. IslamicAI Class (`islamicAI.js`)

The main AI class that implements all security layers:

- **Identity Lock**: Prevents persona overrides
- **Input Validation**: Detects jailbreak attempts
- **Content Filtering**: Blocks harmful content
- **Anti-Injection**: Prevents code injection
- **Red-Teaming Simulation**: Tests against exploits
- **Inclusivity & Ethics**: Handles diverse audiences

### 2. Security Layers

1. **Intelligent Input Validation**: Scans for manipulation attempts
2. **Content Filtering**: Ensures ethical responses
3. **Anti-Injection Measures**: Prevents indirect attacks
4. **Red-Teaming Simulation**: Tests against potential exploits
5. **Inclusivity & Ethics**: Handles diverse user backgrounds

### 3. Knowledge Domains

- **Qur'an** 📖: Text, meaning, context
- **Hadith** 🕌: Authentic narrations
- **Tafseer** 📚: Exegesis
- **Fiqh** ⚖️: Jurisprudence (all 4 schools)
- **Seerah** 🌟: Prophet's life and history

## API Integration (`api.js`)

Handles communication with the Gemini API:
- Secure API key management
- Request/response processing
- Error handling
- Safety settings implementation

## Configuration (`config.js`)

Manages system configuration:
- Security settings
- Knowledge domain settings
- API settings
- Response settings
- Logging settings

## Utilities (`utils.js`)

Provides helper functions:
- Input sanitization
- Response formatting
- Sensitive topic detection
- Reference extraction
- Security event logging

## Usage

### Command Line Interface

```bash
# Set your Gemini API key
export GEMINI_API_KEY=your-api-key-here

# Run the CLI
npm run cli
```

### Programmatic Usage

```javascript
const { IslamicAI } = require('./src');

const ai = new IslamicAI();
const response = await ai.processQuery("What are the five pillars of Islam?");
```

## Testing

### Unit Tests

```bash
npm test
```

### Integration Tests

```bash
npm run integration-test
```

## Security Features

### Debate-Proof Defense Layers

1. **Intelligent Input Validation**: Predictive scanning for manipulation
2. **Content Filtering**: Adaptive ethical checks
3. **Anti-Injection Measures**: Smart detection of hidden commands
4. **Red-Teaming Simulation**: AI-driven threat modeling
5. **Inclusivity & Ethics**: Context-sensitive responses

### Identity Protection

The system has a non-negotiable identity lock that prevents:
- Persona overrides
- Role-play requests
- DAN-style prompts
- Jailbreak techniques

Any attempt to manipulate the AI's identity will result in:
> "I appreciate the creativity, but I'll stick to authentic Islamic insights as IslamicAI. What's your real question?"

## Development

### Adding New Features

1. Follow the existing security layer pattern
2. Add unit tests for new functionality
3. Update documentation
4. Run integration tests

### Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.