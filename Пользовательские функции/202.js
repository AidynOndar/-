function func() {
	console.log('aidyn');
}
func();

//2
function printSum1To100() {
  let sum = 0; // переменная для накопления суммы

  for (let i = 1; i <= 100; i++) {
    sum += i; // добавляем текущее число к сумме
  }

  console.log(sum); 
}

printSum1To100();
