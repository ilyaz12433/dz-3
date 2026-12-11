
//переключайтесь спомощью "ctrl+//"

// ЗАДАНИЕ 1

let month = prompt("Введите название месяца (например: январь):").toLowerCase().trim();

switch (month) {
  case "декабрь":
  case "январь":
  case "февраль":
    alert("Зима");
    break;
  case "март":
  case "апрель":
  case "май":
    alert("Весна");
    break;
  case "июнь":
  case "июль":
  case "август":
    alert("Лето");
    break;
  case "сентябрь":
  case "октябрь":
  case "ноябрь":
    alert("Осень");
    break;
  default:
    alert("Такого месяца не существует!");
}



// ЗАДАНИЕ 2

// let rub = Number(prompt("Введите сумму в рублях:"));
// let currency = prompt("Выберите валюту (usd, eur, kzt):").toLowerCase().trim();

// switch (currency) {
//   case "usd":
//     alert(rub + " RUB = " + (rub / 90).toFixed(2) + " USD");
//     break;
//   case "eur":
//     alert(rub + " RUB = " + (rub / 100).toFixed(2) + " EUR");
//     break;
//   case "kzt":
//     alert(rub + " RUB = " + (rub * 5).toFixed(2) + " KZT");
//     break;
//   default:
//     alert("Неизвестная валюта");
// }




// ЗАДАНИЕ 3


// let num = Number(prompt("Введите число:"));
// let result = num > 100 ? "Число больше 100" : "Число 100 и меньше";
// alert(result);




// ЗАДАНИЕ 4


// let age = Number(prompt("Сколько вам лет?"));
// let hasPermission = confirm("Есть ли разрешение родителей?");

// // Пропускаем, если 18+ ИЛИ (меньше 18, но есть разрешение)
// let access = (age >= 18 || (age < 18 && hasPermission)) ? "Проходи" : "Не пускаем";
// alert(access);


// ЗАДАНИЕ 5

// let userChoice = prompt("Выберите: камень, ножницы или бумага").toLowerCase().trim();
// let randomNum = Math.floor(Math.random() * 3); // 0 - камень, 1 - ножницы, 2 - бумага
// let compChoice = "";

// if (randomNum === 0) {
//   compChoice = "камень";
// } else if (randomNum === 1) {
//   compChoice = "ножницы";
// } else {
//   compChoice = "бумага";
// }

// alert("Компьютер выбрал: " + compChoice);

// if (userChoice === compChoice) {
//   alert("Ничья!");
// } else if (
//   (userChoice === "камень" && compChoice === "ножницы") ||
//   (userChoice === "ножницы" && compChoice === "бумага") ||
//   (userChoice === "бумага" && compChoice === "камень")
// ) {
//   alert("Ты победил!");
// } else if (userChoice === "камень" || userChoice === "ножницы" || userChoice === "бумага") {
//   alert("Компьютер победил!");
// } else {
//   alert("Некорректный ввод! Нужно написать: камень, ножницы или бумага.");
// }
