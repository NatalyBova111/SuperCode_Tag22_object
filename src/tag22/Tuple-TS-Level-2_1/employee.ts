// 1. Описываем тип кортежа (tuple) для сотрудника:
type Employee = [number, string, string, number];

// 2. Массив сотрудников:
const employees: Employee[] = [
  [1, "Anna Müller", "IT", 50000],
  [2, "Max Mustermann", "HR", 42000],
  [3, "Julia Schmidt", "Marketing", 46000],
  [4, "Peter Braun", "Buchhaltung", 44000],
  [5, "Lisa Weber", "Vertrieb", 47000],
];

// 3. Выводим всех сотрудников на консоль:
for (const [id, name, department, salary] of employees) {
  console.log(`ID: ${id}, Name: ${name}, Abteilung: ${department}, Jahresgehalt: ${salary} EUR`);
}
