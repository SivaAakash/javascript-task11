class Person {
    constructor(name, age) {
        this._name=name;
        this._age=age;
    }
    display() {
        console.log(`Name: ${this._name}, Age: ${this._age}`);
    }
}
let result = new Person("John", 30);
result.display();