function buildLetterFrequency(text) {
  const freq = {};
  const lowerText = text.toLowerCase();

  for (const char of lowerText) {
    if (char >= "a" && char <= "z") {
      if (!freq[char]) {
        freq[char] = 1;
      } else {
        freq[char]++;
      }
    }
  }

  return freq;
}

const text = "Hello World! This is an example of a frequency dictionary.";
const frequency = buildLetterFrequency(text);
console.log(frequency);
