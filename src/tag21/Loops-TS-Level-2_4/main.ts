function addToFifty(): void {
  let sum: number = 0;

  while (sum <= 50) {
    // Генерируем случайное целое число от 1 до 10 включительно
    const rand: number = Math.floor(Math.random() * 10) + 1;
    console.log(rand);
    sum += rand;
  }
  // После выхода из цикла выводим итоговое сообщение
  console.log(`${sum} > 50. Stopping right here.`);
}

// Пример вызова функции:
addToFifty();
