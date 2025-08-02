const outputDiv = document.getElementById("output") as HTMLDivElement;

let num: number = 2;
let output: string = "<b>Using do...while loops</b><br>";

do {
  output += num + "<br>";
  num += 2;
} while (num <= 20);

outputDiv.innerHTML = output;

