function getDivisors(num) {
  const div = [];
  for (let i = 1; i <= num; i++) {
    if (num % i === 0) {
      div.push(i);
    }
  }
  return div;
}
console.log(getDivisors(122));
console.log(getDivisors(7)); 

//2
function getCommonDivisors(num1, num2) {
  const divisors1 = getDivisors(num1);
  const divisors2 = getDivisors(num2);
  const common = [];

  for (let divisor of divisors1) {
    if (divisors2.includes(divisor)) {
      common.push(divisor);
    }
  }

  return common;
}
console.log(getCommonDivisors(12, 18));
console.log(getCommonDivisors(7, 14));

//3
function getDigitsSum(num) {
  const digits = num.toString().split('').map(Number);
  let sum = 0;

  for (let digit of digits) {
    sum += digit;
  }

  return sum;
}
console.log(getDigitsSum(123));
console.log(getDigitsSum(999)); 

//4
function getCurrentDay() {
  const days = [
    'Воскресенье', 'Понедельник', 'Вторник', 'Среда',
    'Четверг', 'Пятница', 'Суббота'
  ];
  const today = new Date(4);
  const dayIndex = today.getDay();
  return days[dayIndex];
}
console.log(getCurrentDay()); 

//5
function get(date) {
  const days = [
    'Воскресенье', 'Понедельник', 'Вторник', 'Среда',
    'Четверг', 'Пятница', 'Суббота'
  ];
  const targetDate = typeof date === 'string' ? new Date(date) : date;
  const dayIndex = targetDate.getDay();

  return days[dayIndex];
}
console.log(get('2023-12-25')); 
console.log(get(new Date(2023, 11, 31))); 

//6
function sec(seconds) {
  const second = 24 * 60 * 60; 
  return Math.floor(seconds / second);
}
console.log(sec(86400));  
console.log(sec(100000)); 
console.log(sec(172800)); 

//7
function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}
console.log(isLeapYear(2020)); 
console.log(isLeapYear(2021));
console.log(isLeapYear(2000)); 
console.log(isLeapYear(1999));

//8
function isPrime(num) {
  if (num < 2) return false;
  if (num === 2) return true;
  if (num % 2 === 0) return false;

  const limit = Math.sqrt(num);

  for (let i = 3; i <= limit; i += 2) {
    if (num % i === 0) {
      return false;
    }
  }

  return true;
}
console.log(isPrime(2)); 
console.log(isPrime(3));  
console.log(isPrime(4));  
console.log(isPrime(17));  
console.log(isPrime(25));  








