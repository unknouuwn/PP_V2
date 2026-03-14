document.addEventListener('DOMContentLoaded', function() {
    let container = document.querySelector('.container');    

    function createStudentsList(listArray) {
        let ul = document.createElement('ul');

        for (let student of listArray) {
            let li = document.createElement('li');
            let h2 = document.createElement('h2');
            let span = document.createElement('span');
            
            h2.textContent = student.name;
            span.textContent = `Возраст: ${student.age}`;
            
            li.append(h2);
            li.append(span);
            ul.append(li);
        }

        container.append(ul);
    }

    function onClick() {
        let allStudents=[
            {name: 'Валя', age: 11},
            {name: 'Таня', age: 24},
            {name: 'Рома', age: 21},
            {name: 'Надя', age: 34},
            {name: 'Антон', age: 7}
        ];

        createStudentsList(allStudents);
    }

    let button = document.querySelector('.showList');
    button.addEventListener('click', onClick);
});