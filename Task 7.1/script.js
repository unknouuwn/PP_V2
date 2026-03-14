document.addEventListener('DOMContentLoaded', function() {
    let container = document.querySelector(".container");
    
    function createStudentCard(name, age) {
        let divCard = document.createElement('div');
        let hCard = document.createElement('h2');
        let spanCard = document.createElement('span');

        hCard.textContent = name;
        spanCard.textContent = `Возраст: ${age}`;

        divCard.append(hCard);
        divCard.append(spanCard);
        container.append(divCard);
    }

    createStudentCard('Игорь', 18);
});
