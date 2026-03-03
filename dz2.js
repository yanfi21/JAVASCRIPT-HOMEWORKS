/*
2. Создайте класс Counter.
В конструкторе создайте свойство count со значением 0.
Добавьте метод increase(), который увеличивает count на 1.
Добавьте метод decrease(), который уменьшает count на 1.
Добавьте метод getCurrent(), который возвращает текущее значение.
Проверка: Создайте счетчик, увеличьте 3 раза, уменьшите 1 раз, выведите результат (должно быть 2).
*/

class Counter {
 
    constructor(count) {
        this.count = count
    }

    increase() {
        this.count = this.count + 1
    }

    decrease() {
        this.count = this.count - 1
    }

    getCurrent() {
        console.log(this.count)
    }

}

let number = new Counter(0)

number.increase()
number.increase()
number.increase()
number.decrease()
number.getCurrent()