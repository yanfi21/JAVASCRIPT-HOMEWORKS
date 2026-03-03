/*
7. Создайте класс Product со свойством price.
Реализуйте сеттер price, который принимает новое значение.
Логика: Если цена меньше 0, сеттер должен игнорировать изменение или устанавливать 0. Если цена больше 0 — записывать её.
Создайте товар, попробуйте установить цену -100, затем выведите цену (должна быть 0 или старая).
*/

class Product {
    constructor(price) {
        this.price = price
    }

    setPrice(newPrice) {

        if (newPrice <= 0) {
            this.price = 0
        } else {
            this.price = newPrice
        }
        
    }

    getPrice() {
        console.log(this.price)
    }
}

let sumOne = new Product()
sumOne.setPrice(20)
sumOne.getPrice()


let sumTwo = new Product()
sumTwo.setPrice(-20)
sumTwo.getPrice()

