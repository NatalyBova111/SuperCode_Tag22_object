// 1. Enum для дней недели
enum Weekday {
  Monday,
  Tuesday,
  Wednesday,
  Thursday,
  Friday,
  Saturday,
  Sunday,
}

// 2. Выводим значения Enum Weekday (Monday - Sunday)
console.log("Wochentage:");
for (const day in Weekday) {
  // Это условие исключает числовые ключи (TypeScript double maps enums)
  if (isNaN(Number(day))) {
    console.log(day, Weekday[day as keyof typeof Weekday]);
  }
}

// 3. Enum для месяцев
enum Month {
  January,
  February,
  March,
  April,
  May,
  June,
  July,
  August,
  September,
  October,
  November,
  December,
}

// 4. Выводим значения Enum Month (January - December)
console.log("\nMonate:");
for (const month in Month) {
  if (isNaN(Number(month))) {
    console.log(month, Month[month as keyof typeof Month]);
  }
}
