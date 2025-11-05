function filterArray(numbers, value) {
  console.log("Отриманий масив:", numbers);
  console.log("Порівнюємо з:", value);

  const filteredNumbers = [];
  console.log("Порожній масив створено:", filteredNumbers);

  for (let i = 0; i < numbers.length; i++) {
    const currentNumber = numbers[i];
    console.log(`Перевіряємо елемент ${currentNumber}`);

    if (currentNumber > value) {
      console.log(`✅ ${currentNumber} більше за ${value}, додаємо`);
      filteredNumbers.push(currentNumber);
    } else {
      console.log(`❌ ${currentNumber} не підходить`);
    }
  }

  console.log("Результат фільтрації:", filteredNumbers);
  console.log("---- Кінець виконання функції ----");

  return filteredNumbers;
}

console.log(filterArray([1, 2, 3, 4, 5], 3)); // [4, 5]
console.log(filterArray([1, 2, 3, 4, 5], 4)); // [5]
console.log(filterArray([1, 2, 3, 4, 5], 5)); // []
console.log(filterArray([12, 24, 8, 41, 76], 38)); // [41, 76]
console.log(filterArray([12, 24, 8, 41, 76], 20)); // [24, 41, 76]
