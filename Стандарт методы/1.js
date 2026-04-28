console.log(Math.pow(2, 10));

const arr = [4, 2, 5, 19, 13, 0, 10];
let sumOfCubes = 0;
for (let i = 0; i < arr.length; i++) {
  
  sumOfCubes += arr[i] ** 3;
}
const result = Math.sqrt(sumOfCubes);
console.log(result);