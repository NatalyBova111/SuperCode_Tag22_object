
enum ClothingColor {
  Gelb = "#FFFF00",
  Orange = "#FFA500",
  Pink = "#FF69B4",
  Blau = "#1E90FF",
  Lila = "#800080",
  Grau = "#808080"
}

// Массив всех цветов
const allColors: ClothingColor[] = [
  ClothingColor.Gelb,
  ClothingColor.Orange,
  ClothingColor.Pink,
  ClothingColor.Blau,
  ClothingColor.Lila,
  ClothingColor.Grau
];

// кнопки в HTML 
const container = document.getElementById("color-picker");

if (container) {
  allColors.forEach(color => {
    const btn = document.createElement("button");
    btn.style.backgroundColor = color;
    btn.style.width = "50px";
    btn.style.height = "50px";
    btn.style.margin = "5px";
    btn.title = color; // Подсказка при наведении
    btn.style.border = "none";
    btn.style.borderRadius = "8px";
    container.appendChild(btn);
  });
}
