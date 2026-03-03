/*
9. Создайте класс Item (товар) с параметрами name и price.
Создайте класс Order (заказ).
В конструкторе Order создайте пустой массив items.
Добавьте метод addItem(item), который принимает объект класса Item и кладет его в массив.
Добавьте метод getTotal(), который считает сумму цен всех товаров в заказе.
*/

class Item {
    constructor(name, price) {
        this.name = name
        this.price = price
    }
}

class Order{
    constructor() {
        this.items = []
    }

    addItem(item) {
        
        this.items.push(item)
    }

    getTotal() {
        let total = 0
        for (let i = 0; i < this.items.length; i++) {
            total += this.items[i].price
        }

        console.log(total)
        return total
    }
}

let item1 = new Item("рыба", 51)
let item2 = new Item("окунь", 50)

let order = new Order()
order.addItem(item1)
order.addItem(item2)
order.getTotal()