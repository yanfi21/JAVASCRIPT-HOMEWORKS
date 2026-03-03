/*
3. Создайте базовый класс Animal со свойством name.
Добавьте в Animal метод speak(), который пишет "Животное издает звук".
Создайте класс Dog, который наследуется от Animal.
В классе Dog переопределите метод speak(), чтобы он писал "Гав!".
Создайте собаку по имени "Бобик" и вызовите у неё speak().
*/

class Animal {
    constructor(name){
        this.name = name
    }

    speak(){
        console.log('Животное издает звук')
    }
}

class Dog extends Animal {
    speak(){
        console.log('Гав')
    }
}

let Bobick = new Dog('Бобик')

Bobick.speak()