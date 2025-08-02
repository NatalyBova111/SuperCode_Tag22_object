// 1. Объявляем массив
let friendNames: string[] = ["Georg", "Anass", "Elaine", "Hakan", "Eric", "Kim", "Sergio"];

// 2. Выводим все имена с помощью обычного for-Loop
for (let i = 0; i < friendNames.length; i++) {
  console.log(friendNames[i]);
}

// 3. Выводим все имена с помощью for…of-Loop
for (let name of friendNames) {
  console.log(name);
}
