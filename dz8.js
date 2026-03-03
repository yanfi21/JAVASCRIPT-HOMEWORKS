/*
8. Используйте класс Book (свойства: title, isRead (прочитана ли)).
Метод markAsRead() меняет isRead на true.
Создайте 3 разные книги.
Отметьте как прочитанную только вторую книгу.
Выведите статус всех трех книг. Убедитесь, что первая и третья остались непрочитанными.
*/

class Book {

    constructor(title, isRead) {
        this.isRead = isRead
        this.title = title
    }

    markAsRead() {
        this.isRead = true
    }

    getInfo() {
        console.log(this.isRead, " ", this.title)
    }
}

let BookOne = new Book("Война и мир", false)
BookOne.getInfo()

let BookTwo = new Book("Hello world", false)
BookTwo.markAsRead()
BookTwo.getInfo()

let BookThree = new Book("Напалеон", false)
BookThree.getInfo()