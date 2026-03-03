/*
4. Создайте класс Rectangle с параметрами width (ширина) и height (высота).
Добавьте геттер area, который возвращает площадь (ширина × высота).
Добавьте геттер perimeter, который возвращает периметр.
Важно: Обращайтесь к ним как к свойствам (например, rect.area), а не как к функциям (rect.area()).
*/

class Rectangle {
    constructor(width, height){
        this.width = width
        this.height = height
    }

    get area(){
        return this.height * this.width
    }

    get perimeter(){
        return 2 * (this.height + this.width)
    }
}

let number = new Rectangle(12, 10)

console.log(number.area, " ", number.perimeter)