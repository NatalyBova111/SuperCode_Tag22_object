const countInput = document.getElementById('countInput') as HTMLInputElement;
const outputDiv = document.getElementById('output') as HTMLDivElement;
const generateBtn = document.getElementById('generateBtn') as HTMLButtonElement;

generateBtn.addEventListener('click', () => {
  const count: number = Number(countInput.value);

  let result: string = "L";
  for (let i = 0; i < count; i++) {
    result += "o";
  }
  result += "p";

  outputDiv.textContent = result;
});
