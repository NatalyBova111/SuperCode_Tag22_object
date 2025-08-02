function createImageNames(): string[] {
  let returnArray: string[] = [];
  for (let i = 1; i <= 100; i++) {
    // Преобразуем число к строке с ведущими нулями (3 знака)
    let fileNumber = i.toString().padStart(3, "0");
    let fileName = `image_${fileNumber}.jpg`;
    returnArray.push(fileName);
  }
  return returnArray;
}

console.log(createImageNames());
