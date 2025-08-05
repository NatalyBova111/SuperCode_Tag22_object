type Apple = {
  color: string;
  size: string;
  isSweet: boolean;   // новое свойство
};

const redApple: Apple = { color: 'red', size: 'big', isSweet: true };
const greenApple: Apple = { color: 'green', size: 'small', isSweet: false };
const yellowApple: Apple = { color: 'yellow', size: 'big', isSweet: true };

const apples: Apple[] = [redApple, greenApple, yellowApple];

// 1. Выводим размеры
for (let i = 0; i < apples.length; i++) {
  console.log(apples[i].size);
}

// 2. Выводим цвета
apples.forEach(apple => {
  console.log(apple.color);
});

// 3. Выводим количество яблок
console.log(apples.length);

// 4. Добавляем pinkApple
const pinkApple: Apple = { color: 'pink', size: 'small', isSweet: false };
apples.push(pinkApple);

// 5. Проверяем результат
console.log(apples);
