// Task 1
function getAge(birthYear) {
    let currentYear = new Date().getFullYear();
    let age = currentYear - birthYear;
    return age;
}

console.log(getAge(1998));

// Task 2
function filter(arrayWhiteList, arrayBlackList) {
    let arrayFilter = [];
    for (let element of arrayWhiteList) {
        if (!arrayBlackList.includes(element)) {
            arrayFilter.push(element);
        }
    }

    return arrayFilter;
}

let whiteList = ['my-email@gmail.ru', 'jsfunc@mail.ru', 'annavkmail@vk.ru', 'fullname@skill.ru',
'goodday@day.ru']

let blackList = ['jsfunc@mail.ru','goodday@day.ru']

let result = filter(whiteList, blackList);
console.log(result);

//Task 3
function arrSort(array) {
    for (let i = 0; i < array.length; i++) {
        for (let j = 0; j < array.length - 1; j++) {
            if (array[j] > array[j+1]) {
                let temp = array[j];
                array[j] = array[j+1];
                array[j+1] = temp;
            }
        }
    }

    return array;
}

let sortedArray = arrSort([12,33,3,44,100]);
console.log(sortedArray);