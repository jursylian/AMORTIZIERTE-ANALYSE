function buildGermanLetterFrequency(text) {
  const freq = {};
  const lowerText = text.toLowerCase();

  const validLetters = "abcdefghijklmnopqrstuvwxyzäöüß";

  for (const char of lowerText) {
    if (validLetters.includes(char)) {
      if (!freq[char]) {
        freq[char] = 1;
      } else {
        freq[char]++;
      }
    }
  }

  return freq;
}

const germanText =
  "Fähigkeit und Überzeugung sind wichtig für ein erfolgreiches Leben.";
const germanFreq = buildGermanLetterFrequency(germanText);
console.log(germanFreq);
