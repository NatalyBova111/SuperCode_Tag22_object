// Enum для размера пиццы
enum PizzaSize {
  Small,
  Medium,
  Large,
  Family,
}

// Enum для ингредиентов
enum PizzaIngredients {
  Cheese,
  Onion,
  Salami,
  Tomato,
  Mushrooms,
  Bacon,
  Olives,
  Peppers,
  Pineapple,
  Ham,
}

// Тип для пиццы
type Pizza = {
  size: PizzaSize;
  ingredients: PizzaIngredients[];
};

// 4 разных пиццы
const pizza1: Pizza = {
  size: PizzaSize.Small,
  ingredients: [PizzaIngredients.Cheese, PizzaIngredients.Tomato, PizzaIngredients.Onion],
};

const pizza2: Pizza = {
  size: PizzaSize.Medium,
  ingredients: [PizzaIngredients.Cheese, PizzaIngredients.Salami, PizzaIngredients.Bacon],
};

const pizza3: Pizza = {
  size: PizzaSize.Large,
  ingredients: [PizzaIngredients.Cheese, PizzaIngredients.Mushrooms, PizzaIngredients.Olives, PizzaIngredients.Peppers],
};

const pizza4: Pizza = {
  size: PizzaSize.Family,
  ingredients: [PizzaIngredients.Cheese, PizzaIngredients.Pineapple, PizzaIngredients.Ham],
};

// Собираем массив всех пицц
const pizzas: Pizza[] = [pizza1, pizza2, pizza3, pizza4];

// Вывести все пиццы в консоль
for (const pizza of pizzas) {
  console.log(
    `Size: ${PizzaSize[pizza.size]}, Ingredients: ${pizza.ingredients.map(i => PizzaIngredients[i]).join(", ")}`
  );
}
