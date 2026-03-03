/*
5. Создайте класс MathHelper.
Добавьте статический метод add(a, b), который возвращает сумму.
Добавьте статический метод multiply(a, b), который возвращает произведение.
Попробуйте вызвать эти методы без создания экземпляра класса (например, MathHelper.add(2, 5)).
Убедитесь, что new MathHelper() не нужен.
*/

class MathHelper{

    constructor(a, b){
        this.a = a
        this.b = b
    }

    static add(a, b) {
        return a + b
    }

    static multiply(a, b) {
        return a * b
    }
}

let mutOne = MathHelper.add(2, 5)
let mutTwo = MathHelper.multiply(2, 5)

console.log(mutOne, " ", mutTwo)