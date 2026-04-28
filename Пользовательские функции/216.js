function func1() {
  return 3;
}
function func2() {
  return 5;
}
console.log(func1() + func2()); 

//2
function sum(arr) {
  let res = 0;
  for (let elem of arr) {
    res += elem;
  }
  return res; 
}
let arr = [1, 2, 3, 4, 5];

function func(arr) {
  let res = 0;
  for (let elem of arr) {
    res += elem;
  }
  return res; 
}
console.log(func(arr)); 


//4
console.log(func1() + func2()); 

//5
function sum(arr) {
  let total = 0;
  for (let elem of arr) {
    total += elem;
  }
  return total;
}
let sumResult = sum([1, 2, 3, 4, 5]);
console.log(sumResult); 

//6
function sum(arr) {
  let sum = 0;
  for (let elem of arr) {
    sum += elem;
  }
  return sum; 
}
let res = sum([1, 2, 3, 4, 5]);
console.log(res); 

//7
function add(num) {
  if (num <= 9) {
    return '0' + num;
  } else {
    return num; 
  }
}
console.log(add(5)); 
console.log(add(15)); 

//10
function isPrime(num) {
  if (num < 2) return false;
  if (num === 2) return true; 
  if (num % 2 === 0) return false; 
  for (let i = 3; i <= Math.sqrt(num); i += 2) {
    if (num % i === 0) {
      return false; 
    }
  }
  return true; 
}
console.log(isPrime(13)); 
console.log(isPrime(9));  







