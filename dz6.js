/*
6. Создайте класс Wallet.
Создайте приватное свойство #balance (баланс), которое устанавливается в конструкторе.
Создайте метод deposit(amount), который добавляет деньги к балансу.
Создайте метод getBalance(), который возвращает текущий баланс.
Проверка: Попробуйте обратиться к wallet.#balance снаружи — код должен выдать ошибку (это правильно).
*/

class Wallet {
    
    constructor() {
        this._balance = 20
    }

    deposit(amount) {
        this._balance = this._balance + amount
    }

    getBalance() {
        console.log(this._balance)
    }
}

let myWallet = new Wallet()  
myWallet.deposit(5)          
myWallet.getBalance()