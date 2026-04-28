function getAbsoluteDifference(a, b) {
  return Math.abs(a - b);
}
// Примеры проверки работы скрипта
console.log(`a = 10, b = 3 → |10 - 3| = ${getAbsoluteDifference(10, 3)}`); // 7
console.log(`a = -5, b = 2 → |-5 - 2| = ${getAbsoluteDifference(-5, 2)}`); // 7
console.log(`a = 8, b = 15 → |8 - 15| = ${getAbsoluteDifference(8, 15)}`); // 7
console.log(`a = -4, b = -10 → |-4 - (-10)| = ${getAbsoluteDifference(-4, -10)}`); // 6
console.log(`a = 0, b = 7 → |0 - 7| = ${getAbsoluteDifference(0, 7)}`); // 7
console.log(`a = 5, b = 5 → |5 - 5| = ${getAbsoluteDifference(5, 5)}`); // 0