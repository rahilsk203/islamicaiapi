/**
 * Test suite for language detection functionality
 */

const { LanguageDetector } = require('./language');

// Test suite
class LanguageDetectionTest {
  constructor() {
    this.detector = new LanguageDetector();
    this.passedTests = 0;
    this.totalTests = 0;
  }

  // Helper method to run a test
  runTest(name, testFunction) {
    this.totalTests++;
    try {
      const result = testFunction();
      if (result) {
        this.passedTests++;
        console.log(`✅ ${name}`);
      } else {
        console.log(`❌ ${name}`);
      }
    } catch (error) {
      console.log(`❌ ${name} - Error: ${error.message}`);
    }
  }

  // Test English detection
  testEnglishDetection() {
    const texts = [
      "What are the five pillars of Islam?",
      "Can you explain the concept of Tawhid?",
      "How to perform salah correctly?"
    ];
    
    return texts.every(text => this.detector.detectLanguage(text) === 'en');
  }

  // Test Hindi detection
  testHindiDetection() {
    const texts = [
      "इस्लाम के पाँच स्तंभ क्या हैं?",
      "तवहीद की अवधारणा को समझाएं",
      "सलाह को सही तरीके से कैसे अदा करें?"
    ];
    
    return texts.every(text => this.detector.detectLanguage(text) === 'hi');
  }

  // Test Hinglish detection
  testHinglishDetection() {
    const texts = [
      "What are the five pillars of Islam kya hai?",
      "kaise perform kare salah correctly?",
      "batao tawhid kya hota hai?"
    ];
    
    // Hinglish should be mapped to Hindi
    return texts.every(text => this.detector.detectLanguage(text) === 'hi');
  }

  // Test Bengali detection
  testBengaliDetection() {
    const texts = [
      "ইসলামের পাঁচটি স্তম্ভ কী কী?",
      "তাওহীদের ধারণা ব্যাখ্যা করুন",
      "সালাহ কীভাবে সঠিকভাবে আদায় করবেন?"
    ];
    
    return texts.every(text => this.detector.detectLanguage(text) === 'bn');
  }

  // Test language-specific phrases
  testIslamicPhrases() {
    const englishPhrases = this.detector.getIslamicPhrases('en');
    const hindiPhrases = this.detector.getIslamicPhrases('hi');
    
    return englishPhrases.greeting === 'Bismillah' && 
           hindiPhrases.closing === 'अल्लाह हमें लाभकारी ज्ञान की ओर मार्गदर्शन करें।';
  }

  // Test response formatting
  testResponseFormatting() {
    const englishResponse = "This is a test response.";
    const hindiResponse = "यह एक परीक्षण प्रतिक्रिया है।";
    
    const formattedEnglish = this.detector.formatResponse(englishResponse, 'en');
    const formattedHindi = this.detector.formatResponse(hindiResponse, 'hi');
    
    return formattedEnglish.includes('Bismillah') && 
           formattedHindi.includes('बिस्मिल्लाह');
  }

  // Test mixed language detection
  testMixedLanguageDetection() {
    const text = "Bismillah, what is the meaning of salah?";
    const detected = this.detector.detectLanguage(text);
    
    // Should detect as mixed or English
    return ['en', 'mixed'].includes(detected);
  }

  // Run all tests
  runAllTests() {
    console.log('Running Language Detection Tests...\n');
    
    this.runTest('English Detection', () => this.testEnglishDetection());
    this.runTest('Hindi Detection', () => this.testHindiDetection());
    this.runTest('Hinglish Detection', () => this.testHinglishDetection());
    this.runTest('Bengali Detection', () => this.testBengaliDetection());
    this.runTest('Islamic Phrases', () => this.testIslamicPhrases());
    this.runTest('Response Formatting', () => this.testResponseFormatting());
    this.runTest('Mixed Language Detection', () => this.testMixedLanguageDetection());
    
    console.log(`\nLanguage Detection Tests completed: ${this.passedTests}/${this.totalTests} passed`);
    
    if (this.passedTests === this.totalTests) {
      console.log('🎉 All language detection tests passed!');
      return true;
    } else {
      console.log('❌ Some language detection tests failed.');
      return false;
    }
  }
}

// Run tests if this file is executed directly
if (require.main === module) {
  const tester = new LanguageDetectionTest();
  const success = tester.runAllTests();
  process.exit(success ? 0 : 1);
}

// Export for use in other test files
module.exports = { LanguageDetectionTest };