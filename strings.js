// Task 1

let password = "gfdg-";

if (password.length > 4 && (password.includes("-") || (password.includes("_")))) {
    console.log("Пароль надежный!");
} else {
    console.log("Пароль недостаточно надежный!");
}

// Task 2

let userName = "Тимур";
let userSurname = "Кузнецов";

let trueUserName = (userName.substring(0,1)).toUpperCase() + (userName.substring(1).toLowerCase());
let trueUserSurname = (userSurname.substring(0,1)).toUpperCase() + (userSurname.substring(1).toLowerCase());

((userName === trueUserName) && (userSurname === trueUserSurname)) ? console.log("Имя осталось без изменений") : console.log("Имя было преобразовано");

// Task 3

let number = 8;

if (number % 2 === 0) {
    console.log("Число четное");
} else {
    console.log("Число нечетное");
}