// Task 1
let count = 4;
let n = 100;
let m = -5;
let array = [];

for (let i = 0; i < count; i++) {
    let range = Math.abs(m - n);
    let inRange = Math.round(Math.random() * range);
    let min = Math.min(m, n);
    array.push(min + inRange);
}
console.log(array);

//Task 2
let count2 = 5;
let array2 = [];
for (let i = 0; i < count2; i++) {
    array2.push(i + 1);
}

for (let i = 0; i < array2.length; i++) {
    let temp = array2[i];
    let j = Math.floor(Math.random() * count2);
    array2[i] = array2[j];
    array2[j] = temp;
}

console.log(array2);

//Task 3
let nSearch = 5;
let find = -1;
for (let i = 0; i < array2.length; i++) {
    if (array2[i] === nSearch) find = i;
}

find >= 0 ? console.log(`n = ${nSearch}; индекс элемента = ${find}`) : console.log(`n = ${nSearch}; элемент не найден`)

//Task 4
let arr1 = [2, 2, 17, 21, 45, 12, 54, 31, 53, 49];
let arr2 = [12, 44, 23, 5, 64];
let arr3 = [];

let j = 0;
for (let i = 0; i < arr1.length + arr2.length; i++) {
    if (i < arr1.length) {
        arr3.push(arr1[i]);
    } else {
        arr3.push(arr2[j++]);
    }
}

console.log(arr3);