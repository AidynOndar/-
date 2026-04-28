function allEven(arr) {
  for (let elem of arr) {
    if (elem % 2 !== 0) {
      return false; 
    }
  }
  return true;
}
console.log(allEven([2, 4, 6, 8]));    
console.log(allEven([1, 2, 3, 4]));    
console.log(allEven([0, -2, 10]));      
console.log(allEven([]));                
