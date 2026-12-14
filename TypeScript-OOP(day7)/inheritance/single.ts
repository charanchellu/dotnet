/**
 * SINGLE INHERITANCE
 * One child class (Dog) inherits from one parent class (Animal).
 */

class Animal {
    constructor(public name: string) {}

    eat(): void {
        console.log(`${this.name} is eating.`);
    }
}

class Dog extends Animal {
    constructor(name: string, public breed: string) {
        super(name); // Initialize the parent-class property.
    }

    bark(): void {
        console.log(`${this.name}, a ${this.breed}, is barking.`);
    }
}

const dog = new Dog("Buddy", "Golden Retriever");
dog.eat();
dog.bark();

export {};
