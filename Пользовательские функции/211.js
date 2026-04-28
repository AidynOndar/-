function func(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
    if (sum >= 10) {
      return i + 1; 
    }
  }
}
let res = func([1, 2, 3, 4, 5]);
console.log(res); 
