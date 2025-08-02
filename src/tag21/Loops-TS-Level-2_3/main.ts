function getNumberOfVowels(input: string): number {
  const vowels: string[] = ['a', 'e', 'i', 'o', 'u'];
  let count: number = 0;
  // Приводим строку к нижнему регистру для универсальности
  for (let i = 0; i < input.length; i++) {
    if (vowels.includes(input[i].toLowerCase())) {
      count++;
    }
  }
  return count;
}

// Примеры тестов:
console.log(getNumberOfVowels("Hallo Welt"));       // 3 (a, o, e)
console.log(getNumberOfVowels("TYPE"));             // 1 (E)
console.log(getNumberOfVowels("JavaScript"));       // 3 (a, a, i)
console.log(getNumberOfVowels("Schönes Wetter!"));  // 3 (ö не считается, только aeiou: e, e, e)
console.log(getNumberOfVowels("AEIOU"));            // 5
