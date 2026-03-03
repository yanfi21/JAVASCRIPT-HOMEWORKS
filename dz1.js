/*
1. Создайте класс User.
В конструкторе принимайте name (имя) и сохраняйте его в свойство объекта.
Добавьте метод sayHi(), который выводит в консоль: "Привет, меня зовут [имя]".
Создайте двух пользователей (например, "Анна" и "Иван") и вызовите у каждого метод sayHi().
*/

class User {
    constructor(name) {
        this.name = name
    }
    sayHi() {
        console.log('Привет меня зовут', this.name)
    }
}

let userOne = new User('Анна')
let userTwo = new User('Иван')

userOne.sayHi()
userTwo.sayHi()