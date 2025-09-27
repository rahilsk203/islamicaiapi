const { LanguageDetector } = require('./language');

const detector = new LanguageDetector();

// Test cases
const testCases = [
  { text: "What are the five pillars of Islam?", expected: 'en' },
  { text: "इस्लाम के पाँच स्तंभ क्या हैं?", expected: 'hi' },
  { text: "What are the five pillars of Islam kya hai?", expected: 'hi' },
  { text: "ইসলামের পাঁচটি স্তম্ভ কী কী?", expected: 'bn' },
  { text: "Bismillah, what is the meaning of salah?", expected: 'en' }
];

console.log('Language Detection Debug Tests:');
console.log('================================');

testCases.forEach((testCase, index) => {
  console.log(`\nDebugging Test ${index + 1}:`);
  console.log(`Text: "${testCase.text}"`);
  
  // Manual Unicode check
  const trimmedText = testCase.text.trim();
  const devanagariRegex = /[\u0900-\u097F]/;
  const bengaliRegex = /[\u0980-\u09FF]/;
  
  const devanagariMatches = trimmedText.match(devanagariRegex);
  const bengaliMatches = trimmedText.match(bengaliRegex);
  
  console.log(`Devanagari matches: ${devanagariMatches ? devanagariMatches.length : 0}`);
  console.log(`Bengali matches: ${bengaliMatches ? bengaliMatches.length : 0}`);
  
  const detected = detector.detectLanguage(testCase.text);
  const passed = detected === testCase.expected;
  console.log(`Expected: ${testCase.expected}, Detected: ${detected} ${passed ? '✅' : '❌'}`);
});

// Test language-specific phrases
console.log('\nLanguage-Specific Phrases:');
console.log('==========================');
const languages = ['en', 'hi', 'bn', 'ur'];
languages.forEach(lang => {
  const phrases = detector.getIslamicPhrases(lang);
  console.log(`${lang}: greeting="${phrases.greeting}", closing="${phrases.closing}"`);
});

// Test response formatting
console.log('\nResponse Formatting Test:');
console.log('========================');
const englishResponse = "This is a test response.";
const hindiResponse = "यह एक परीक्षण प्रतिक्रिया है।";

console.log(`English response: "${englishResponse}"`);
console.log(`Hindi response: "${hindiResponse}"`);

const formattedEnglish = detector.formatResponse(englishResponse, 'en');
const formattedHindi = detector.formatResponse(hindiResponse, 'hi');

console.log(`Formatted English: "${formattedEnglish}"`);
console.log(`Formatted Hindi: "${formattedHindi}"`);

console.log(`Contains Bismillah: ${formattedEnglish.includes('Bismillah')}`);
console.log(`Contains बिस्मिल्लाह: ${formattedHindi.includes('बिस्मिल्लाह')}`);