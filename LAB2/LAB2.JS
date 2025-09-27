//task1
import mul, { add, subtract, PI } from './moduks.js';
console.log(mul(2, 3));
console.log(subtract(5, 2));
console.log(add(2, 3));
 console.log(PI);
//task2
class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    show() {
        console.log(`Name: ${this.name}, Age: ${this.age}`);
    }
}
const person = new Person('ahmed', 22);
person.show();
//task3
class Student extends Person {
    constructor(name, age, university, faculty, finalGrade) {
        super(name, age);
        this.university = university;
        this.faculty = faculty;
        this.finalGrade = finalGrade;
    }
    showDetails() {
        console.log(`${this.name} is a student in faculty of ${this.faculty} in university ${this.university} And his final grade is ${this.finalGrade}`);
    }
}
const student = new Student('Ahmed', 22, 'luxor', 'IT', 'A');
student.showDetails();
// //task4
const mixin = {
    printName() {
        console.log(`Name: ${this.name}`);
    },
    printAge() {
        console.log(`Age: ${this.age}`);
    }
};
Object.assign(Student.prototype, mixin);
student.printName();
student.printAge();
// //task5
const std={s:{name:'ahmed',age:22}};
const handler = {
    set(target, prop, value) {
        if (prop == 'name') {
            if (typeof value != 'string' || value.length != 7) {
                throw new Error('Name must be a string of exactly 7 characters.');
            }
        } else if (prop == 'address') {
            if (typeof value != 'string') {
                throw new Error('Address must be a string.');
            }
        } else if (prop == 'age') {
            if (typeof value != 'number' || value < 6 || value > 25) {
                throw new Error('Age must be a number between 6 and 25.');
            }
        } else {
            throw new Error(`Property ${prop} is not allowed.`);
        }
        target[prop] = value;
        return true;
    }
};
const dynamicObject = new Proxy(std, handler);
dynamicObject.name = 'Ahmee12';
dynamicObject.address = '123 Street';
dynamicObject.age = 22;
console.log(dynamicObject);
// //bouns
//task1
const tips = new Map([
    ['Sunday', 'tip1!'],
    ['Monday', 'tip2'],
    ['Tuesday', 'tip3'],
    ['Wednesday', 'tip4'],
    ['Thursday', 'tip5'],
    ['Friday', 'tip6'],
    ['Saturday', 'tip7']
]);

function displayTipForToday() {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const today = days[new Date().getDay()];
    const tip = tips.get(today);
    alert(`Tip for today: ${tip}`);
}
window.onload = displayTipForToday;

//task2
// https://www.cronj.com/blog/javascript-es7-es8-new-features
//Object.values() and Object.entries()
//Exponentiation Operator ()**

//task3

// to serach 
//task4
class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

class LinkedList {
    constructor() {
        this.head = null;
    }

    add(data) {
        const newNode = new Node(data);
        if (!this.head) {
            this.head = newNode;
        } else {
            let current = this.head;
            while (current.next) {
                current = current.next;
            }
            current.next = newNode;
        }
    }

    remove(data) {
        if (!this.head) return;

        if (this.head.data == data) {
            this.head = this.head.next;
            return;
        }
        let current = this.head;
        while (current.next && current.next.data != data) {
            current = current.next;
        }
        if (current.next) {
            current.next = current.next.next;
        }
    }

    display() {
        let current = this.head;
        while (current) {
            console.log(current.data);
            current = current.next;
        }
    }
}

const list = new LinkedList();
list.add(10);
list.add(20);
list.add(30);
list.display();
list.remove(20);
list.display();