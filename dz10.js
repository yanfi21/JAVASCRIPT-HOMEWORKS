/*
10. Создайте класс TodoList.
Внутри должно быть приватное свойство #tasks (массив).
Метод addTask(text) — добавляет задачу в массив.
Метод removeTask(index) — удаляет задачу по номеру.
Метод listTasks() — выводит все задачи в консоль с номерами.
Сценарий: Создайте список, добавьте 3 задачи, удалите вторую, выведите остаток.
*/

class TodoList {
    #tasks = []

    addTask(text) {
        this.#tasks.push(text)
    }

    removeTask(index) {
        this.#tasks.splice(index, 1)
    }

    listTasks() {
        for (let i = 0; i < this.#tasks.length; i++) {
            console.log(i, ') ', this.#tasks[i])
        }
    }
}

let task = new TodoList()


task.addTask("Купить мыло")
task.addTask("Помыть полы")
task.addTask("Постирать рубашку")

task.removeTask(1)

task.listTasks()

