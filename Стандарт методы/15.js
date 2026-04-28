let num = 12345;
let arr = String(num).split('');

let sum = 0;
for (let digit of arr) {
  sum = sum + Number(digit); // или sum += Number(digit)
}

console.log(sum); // 15