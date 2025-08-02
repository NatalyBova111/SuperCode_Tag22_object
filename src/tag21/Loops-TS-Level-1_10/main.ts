function getHighestNumber(numbers: number[]): number {
  if (numbers.length === 0) {
    throw new Error("Das Array ist leer");
  }

  let max = numbers[0];

  for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] > max) {
      max = numbers[i];
    }
  }

  return max;
}

// Тесты
console.log(getHighestNumber([1, 5, 3, 9, 2]));       // 9
console.log(getHighestNumber([12, 44, 3, 99, 24]));   // 99
console.log(getHighestNumber([-5, -1, -8, -3]));      // -1
console.log(getHighestNumber([100]));                 // 100
