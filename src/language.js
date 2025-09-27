/**
 * Language detection and translation utilities for IslamicAI
 * Provides intelligent language detection and response in the same language
 */

// Language detection mapping
const LANGUAGE_CODES = {
  'en': 'English',
  'hi': 'Hindi',
  'bn': 'Bengali',
  'ur': 'Urdu',
  'ar': 'Arabic',
  'es': 'Spanish',
  'fr': 'French',
  'de': 'German',
  'zh': 'Chinese',
  'ru': 'Russian',
  'pt': 'Portuguese',
  'ja': 'Japanese',
  'ko': 'Korean',
  'tr': 'Turkish',
  'fa': 'Persian',
  'id': 'Indonesian',
  'ms': 'Malay',
  'th': 'Thai',
  'vi': 'Vietnamese',
  'tl': 'Tagalog',
  'sw': 'Swahili'
};

// Common language indicators in text
const LANGUAGE_INDICATORS = {
  'hinglish': ['kya', 'hai', 'hain', 'kar', 'sakte', 'hain', 'kaise', 'karo', 'kijiye'],
  'urdu': ['کیا', 'ہے', 'کر', 'کرنا', 'ہو', 'رہا', 'تھا', 'گیا'],
  'bengali': ['কি', 'আছে', 'কর', 'করতে', 'হয়', 'ছিল', 'গেছে'],
  'hindi': ['क्या', 'है', 'कर', 'करना', 'हो', 'था', 'गया'],
  'arabic': ['ما', 'هو', 'كيف', 'لماذا', 'أين', 'متى', 'من', 'الذي', 'التي'],
  'mixed': ['bismillah', 'inshaallah', 'jazakallah', 'assalamu alaikum', 'wa alaikum assalam']
};

// Language-specific Islamic phrases
const ISLAMIC_PHRASES = {
  'en': {
    greeting: 'Bismillah',
    closing: 'May Allah guide us to beneficial knowledge.',
    error: 'I am experiencing technical difficulties. Please try again later.'
  },
  'hi': {
    greeting: 'बिस्मिल्लाह',
    closing: 'अल्लाह हमें लाभकारी ज्ञान की ओर मार्गदर्शन करें।',
    error: 'मुझे तकनीकी समस्याओं का सामना करना पड़ रहा है। कृपया बाद में पुन: प्रयास करें।'
  },
  'bn': {
    greeting: 'বিসমিল্লাহ',
    closing: 'আল্লাহ আমাদের উপকারী জ্ঞানের দিকে পরিচালনা করুন।',
    error: 'আমি প্রযুক্তিগত সমস্যার সম্মুখীন হচ্ছি। পরে আবার চেষ্টা করুন।'
  },
  'ur': {
    greeting: 'بسم اللہ',
    closing: 'اللہ ہمیں فائدہ مند علم کی طرف راہنمائی فرمائے۔',
    error: 'مجھے ٹیکنیکل دشواریوں کا سامنا کرنا پڑ رہا ہے۔ بعد میں دوبارہ کوشش کریں۔'
  },
  ' mixed': {
    greeting: 'Bismillah | बिस्मिल्लाह | বিসমিল্লাহ',
    closing: 'May Allah guide us to beneficial knowledge | अल्लाह हमें लाभकारी ज्ञान की ओर मार्गदर्शन करें | আল্লাহ আমাদের উপকারী জ্ঞানের দিকে পরিচালনা করুন',
    error: 'Technical difficulties | तकनीकी समस्याएं | প্রযুক্তিগত সমস্যা'
  }
};

class LanguageDetector {
  /**
   * Detect the language of the input text
   * @param {string} text - Input text to analyze
   * @returns {string} - Detected language code
   */
  detectLanguage(text) {
    if (!text || typeof text !== 'string') {
      return 'en'; // Default to English
    }
    
    const trimmedText = text.trim();
    
    // Unicode range detection for more accurate language identification
    const unicodeRanges = {
      'hi': /[\u0900-\u097F]/, // Devanagari (Hindi)
      'bn': /[\u0980-\u09FF]/, // Bengali
      'ar': /[\u0600-\u06FF]/, // Arabic
      'ur': /[\u0600-\u06FF]/, // Urdu (shares Arabic script)
      'zh': /[\u4E00-\u9FFF]/, // Chinese
      'ja': /[\u3040-\u309F\u30A0-\u30FF]/, // Japanese
      'ko': /[\uAC00-\uD7AF]/, // Korean
      'ru': /[\u0400-\u04FF]/, // Cyrillic (Russian)
      'th': /[\u0E00-\u0E7F]/, // Thai
      'he': /[\u0590-\u05FF]/  // Hebrew
    };
    
    // Count characters in each script
    const scriptCounts = {};
    for (const [lang, regex] of Object.entries(unicodeRanges)) {
      const matches = trimmedText.match(new RegExp(regex, 'g'));
      scriptCounts[lang] = matches ? matches.length : 0;
    }
    
    // Find the script with the most characters
    let maxScript = 'en';
    let maxCount = 0;
    
    for (const [script, count] of Object.entries(scriptCounts)) {
      if (count > maxCount) {
        maxCount = count;
        maxScript = script;
      }
    }
    
    // If we found a significant amount of non-Latin script, use that
    // Lower the threshold to just 1 character for better detection
    if (maxCount > 0) {
      // Special handling for Urdu (shares Arabic script with Arabic)
      if (maxScript === 'ar' || maxScript === 'ur') {
        // Check for Urdu-specific words
        const urduWords = ['کیا', 'ہے', 'کر', 'کرنا', 'ہو', 'رہا', 'تھا', 'گیا'];
        const urduCount = urduWords.filter(word => trimmedText.includes(word)).length;
        
        if (urduCount > 0) {
          return 'ur'; // Urdu
        }
        
        // Check for Arabic-specific words
        const arabicWords = ['ما', 'هو', 'كيف', 'لماذا', 'أين', 'متى', 'من', 'الذي', 'التي'];
        const arabicCount = arabicWords.filter(word => trimmedText.includes(word)).length;
        
        if (arabicCount > 0) {
          return 'ar'; // Arabic
        }
        
        // Default to Urdu for Arabic script if no specific indicators
        return 'ur';
      }
      
      return maxScript;
    }
    
    // Check for specific language indicators in Latin script
    const lowerText = trimmedText.toLowerCase();
    
    // Check for hinglish indicators
    const hinglishCount = LANGUAGE_INDICATORS.hinglish.filter(indicator => 
      lowerText.includes(indicator)).length;
    
    if (hinglishCount > 0) {
      return 'hi'; // Map hinglish to Hindi
    }
    
    // Check for mixed Islamic phrases
    const mixedCount = LANGUAGE_INDICATORS.mixed.filter(phrase => 
      lowerText.includes(phrase.toLowerCase())).length;
    
    if (mixedCount > 0) {
      return 'mixed';
    }
    
    // Default to English for Latin script
    return 'en';
  }
  
  /**
   * Get language-specific Islamic phrases
   * @param {string} languageCode - Language code
   * @returns {object} - Language-specific phrases
   */
  getIslamicPhrases(languageCode) {
    return ISLAMIC_PHRASES[languageCode] || ISLAMIC_PHRASES['en'];
  }
  
  /**
   * Format response in the detected language
   * @param {string} response - Original response
   * @param {string} languageCode - Detected language
   * @returns {string} - Formatted response
   */
  formatResponse(response, languageCode) {
    if (!response || typeof response !== 'string') {
      return this.getIslamicPhrases(languageCode).error;
    }
    
    const phrases = this.getIslamicPhrases(languageCode);
    
    // Add greeting if not already present and response is substantial
    if (!response.includes(phrases.greeting) && response.length > 50) {
      response = `${phrases.greeting}. ${response}`;
    }
    
    // Add closing if not already present and response is substantial
    if (!response.includes(phrases.closing) && response.length > 100) {
      response = `${response} ${phrases.closing}`;
    }
    
    return response;
  }
  
  /**
   * Get language name from code
   * @param {string} code - Language code
   * @returns {string} - Language name
   */
  getLanguageName(code) {
    return LANGUAGE_CODES[code] || 'English';
  }
}

// Export the language detector
module.exports = { LanguageDetector, LANGUAGE_CODES, ISLAMIC_PHRASES };