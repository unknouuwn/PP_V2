document.addEventListener('DOMContentLoaded', function() {
    let container = document.querySelector(".container");
    
    function createStudentCard(studentObj) {
        let divCard = document.createElement('div');
        let hCard = document.createElement('h2');
        let spanCard = document.createElement('span');

        hCard.textContent = studentObj.name;
        spanCard.textContent = `Возраст: ${student.age}`;

        divCard.append(hCard);
        divCard.append(spanCard);
        container.append(divCard);
    }

    let student = {
        name: 'Игорь',
        age: 17
    }

    createStudentCard(student);
});
