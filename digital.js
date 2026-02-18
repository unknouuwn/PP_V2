// Task 1

let x1 = -5;
let x2 = 10;
let y1 = 8;
let y2 = 5;

let square = Math.abs(x2 - x1) * Math.abs(y2 - y1);

console.log("Площадь треугольника: " + square);


// Task 2
let a = 13.890123;
let b = 2.891564;
let n = 3;

let exact_a = Math.floor(a % 1 * Math.pow(10, n));
let exact_b = Math.floor(b % 1 * Math.pow(10, n));

console.log("Дробная часть a: " + exact_a + ", дробная часть b: " + exact_b);
console.log(exact_a > exact_b);
console.log(exact_a < exact_b);
console.log(exact_a >= exact_b);
console.log(exact_a <= exact_b);
console.log(exact_a === exact_b);
console.log(exact_a !== exact_b);


// Task 3
function randomizeNumber(n, m) {
    let range = Math.abs(m - n);
    let inRange = Math.round(Math.random() * range);
    let min = Math.min(m, n);
    let randomNumber = (min + inRange);
    return randomNumber;
}

let random_1 = randomizeNumber(-3, -10);
let random_2 = randomizeNumber(-3, -10);

console.log(random_1, random_2);
console.log(random_1 > random_2);
console.log(random_1 < random_2);
console.log(random_1 >= random_2);
console.log(random_1 <= random_2);
console.log(random_1 === random_2);
console.log(random_1 !== random_2);