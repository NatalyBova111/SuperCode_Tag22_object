function getGrade(scores: number[]): string {
  if (scores.length === 0) return "Keine Werte";

  // Считаем сумму баллов
  const sum = scores.reduce((acc, curr) => acc + curr, 0);
  // Считаем среднее значение
  const average = sum / scores.length;

  // Определяем оценку по условиям
  if (average < 50) return "Ungenügend";
  else if (average < 60) return "Mangelhaft";
  else if (average < 70) return "Ausreichend";
  else if (average < 80) return "Befriedigend";
  else if (average < 90) return "Gut";
  else return "Sehr gut";
}

// Примеры тестов:
console.log(getGrade([44, 11, 70, 80, 52, 88, 94, 3, 25, 46])); // Mangelhaft
console.log(getGrade([80, 90, 95, 100])); // Sehr gut
console.log(getGrade([60, 67, 65])); // Ausreichend
console.log(getGrade([51, 55, 59])); // Mangelhaft
console.log(getGrade([78, 75, 72])); // Befriedigend
console.log(getGrade([0, 10, 5])); // Ungenügend
