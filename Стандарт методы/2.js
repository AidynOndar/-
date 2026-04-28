// Находим квадратный корень из 587
const sqrt = Math.sqrt(587);

// Округляем в меньшую сторону (floor)
const floorValue = Math.floor(sqrt);

// Округляем в большую сторону (ceil)
const ceilValue = Math.ceil(sqrt);

// Создаём объект с результатами
const result = {
  floor: floorValue,
  ceil: ceilValue
};

// Выводим результат в консоль
console.log(result);
// Результат: { floor: 24, ceil: 25 }
