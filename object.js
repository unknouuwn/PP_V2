//Task 1

function getOlderUser(userA, userB) {
    if (userA.age > userB.age) {
        return userA.name;
    }
    return userB.name;
}

let user1 = {
    name: "Игорь",
    age: 17 
}

let user2 = {
    name: "Оля",
    age: 21
}

let result = getOlderUser(user1, user2);
console.log(result);

//Task 2

function getOlderUserArray(users) {
    let maxAge = -1;
    let olderUser = null;
    for (let user of users) {
        if (user.age > maxAge) {
            maxAge = user.age;
            olderUser = user;
        }
    }

    return olderUser.name;
}

let allUsers = [
    {name: "Валя", age: 11},
    {name: "Таня", age: 24},
    {name: "Рома", age: 21},
    {name: "Тимур", age: 35},
    {name: "Надя", age: 34},
    {name: "Антон", age: 7},
];

let olderUserName = getOlderUserArray(allUsers);
console.log(olderUserName);

//Task 3

function filter(array, key, value) {
    let newArray = [];
    for (let element of array) {
        if (element[key] === value) newArray.push(element); 
    }
    
    return newArray;
}

let objects = [
    {name: "Василий", surname: "Васильев"},
    {name: "Иван", surname: "Иванов"},
    {name: "Иван", surname: "Кузнецов"},
    {name: "Пётр", surname: "Петров"},
];

let filterArray = filter(objects, "name", "Иван");
console.log(filterArray);