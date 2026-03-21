(function() {

    function getMaxId(array) {
        let maxId = 0;
        for (let item of array) {
            if (item.id > maxId) maxId = item.id;
        }
        return maxId + 1;
    }

    function saveData(key, data) {
        let jsonData = JSON.stringify(data);
        localStorage.setItem(`${key}`, jsonData);
    }

    function getData(key) {
        let data = JSON.parse(localStorage.getItem(key));
        return data;
    }

    function createAppTitle(title) {
        let appTitle = document.createElement("h2");
        appTitle.innerHTML = title;
        return appTitle;
    }

    function createTodoItemForm() {
        let form = document.createElement("form");
        let input = document.createElement("input");
        let buttonWrapper = document.createElement("div");
        let button = document.createElement("button");
        
        form.classList.add("input-group", "mb-3");
        input.classList.add("form-control");
        input.placeholder = "Введите название нового дела";
        buttonWrapper.classList.add("input-group-append");
        button.classList.add("btn", "btn-primary");
        button.disabled = true;
        button.textContent = "Добавить дело"

        buttonWrapper.append(button);
        form.append(input);
        form.append(buttonWrapper);

        return {
            form,
            input,
            button
        };
    }

    function createTodoList() {
        let list = document.createElement("ul");
        list.classList.add("list-group");
        return list;
    }

    function createTodoItem(itemObj) {
        let item = document.createElement("li");
        let buttonGroup = document.createElement("div");
        let doneButton = document.createElement("button");
        let deleteButton = document.createElement("button");

        item.classList.add("list-group-item", "d-flex", "justify-content-between", "align-items-center");
        item.textContent = itemObj.name;

        buttonGroup.classList.add("btn-group", "btn-group-sm");
        doneButton.classList.add("btn", "btn-success");
        doneButton.textContent = "Готово";
        deleteButton.classList.add("btn", "btn-danger");
        deleteButton.textContent = "Удалить";

        buttonGroup.append(doneButton);
        buttonGroup.append(deleteButton);
        item.append(buttonGroup);

        return {
            item,
            doneButton,
            deleteButton
        };
    }

    function createTodoApp(container, title = "Список дел", listName) {
        let arrItems = [];
        
        let todoAppTitle = createAppTitle(title);
        let todoItemForm = createTodoItemForm();
        let todoList = createTodoList();

        container.append(todoAppTitle);
        container.append(todoItemForm.form);
        container.append(todoList);

        let savedData = getData(listName);
        if (savedData) {
            arrItems = savedData;

            for (let itemObj of arrItems) {
                let todoItem = createTodoItem(itemObj);

                if (itemObj.done) {
                    todoItem.item.classList.add("list-group-item-success");
                }

                todoItem.doneButton.addEventListener("click", function() {
                    todoItem.item.classList.toggle("list-group-item-success");
                    for (let item of arrItems) {
                        if (itemObj.id === item.id) {
                            if (item.done) {
                                item.done = false;
                            } else {
                                item.done = true;
                            }
                        }
                    }
                    saveData(listName, arrItems);
                    console.log(arrItems);
                });

                todoItem.deleteButton.addEventListener("click", function() {
                    if (confirm("Вы уверены?")) {
                        let index = arrItems.findIndex(i => i.id === itemObj.id);
                        if (index !== -1) arrItems.splice(index, 1);
                        todoItem.item.remove();
                    }
                    saveData(listName, arrItems);
                });

                todoList.append(todoItem.item)
            }
        }

        todoItemForm.input.addEventListener("input", function() {
            todoItemForm.button.disabled = !todoItemForm.input.value;
        });

        todoItemForm.form.addEventListener("submit", function(e) {
            e.preventDefault();

            if (!todoItemForm.input.value) {
                return;
            }

            let itemObj = {
                id: getMaxId(arrItems),
                name: todoItemForm.input.value,
                done: false,
            }

            arrItems.push(itemObj);

            let todoItem = createTodoItem(itemObj);
            saveData(listName, arrItems);
            
            todoItem.doneButton.addEventListener("click", function() {
                todoItem.item.classList.toggle("list-group-item-success");
                for (let item of arrItems) {
                    if (itemObj.id === item.id) {
                        if (item.done) {
                            item.done = false;
                        } else {
                            item.done = true;
                        }
                    }
                }
                saveData(listName, arrItems);
                console.log(arrItems);
            });

            todoItem.deleteButton.addEventListener("click", function() {
                if (confirm("Вы уверены?")) {
                    let index = arrItems.findIndex(i => i.id === itemObj.id);
                    if (index !== -1) arrItems.splice(index, 1);
                    todoItem.item.remove();
                }
                saveData(listName, arrItems);
            });

            todoList.append(todoItem.item)

            todoItemForm.input.value = "";
            todoItemForm.button.disabled = true;

            console.log(arrItems);
        });
    }
    
    window.createTodoApp = createTodoApp;
})();