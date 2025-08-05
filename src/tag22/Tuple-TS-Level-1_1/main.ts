// 1. Создаём тип Tuple
type StarWarsActor = [string, string];

// 2. Один кортеж (Tuple)
const starWarsActor: StarWarsActor = ["Luke Skywalker", "Mark Hamill"];

// 3. Массив кортежей
const starWarsActors: StarWarsActor[] = [
  ["Luke Skywalker", "Mark Hamill"],
  ["Darth Vader", "James Earl Jones"],
  ["Yoda", "Frank Oz"],
  ["Han Solo", "Harrison Ford"],
  ["Princess Leia", "Carrie Fisher"]
];

// 4. Выводим содержимое с помощью цикла
for (const [character, actor] of starWarsActors) {
  console.log(`${actor} spielt ${character}`);
}
