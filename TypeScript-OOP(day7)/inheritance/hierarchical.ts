/**
 * HIERARCHICAL INHERITANCE
 * Car and Bike inherit from the same parent class (Vehicle).
 */

class Vehicle {
    constructor(public brand: string) {}

    start(): void {
        console.log(`${this.brand} vehicle has started.`);
    }
}

class Car extends Vehicle {
    constructor(brand: string, public numberOfDoors: number) {
        super(brand);
    }

    showCarDetails(): void {
        console.log(`Car: ${this.brand}, doors: ${this.numberOfDoors}`);
    }
}

class Bike extends Vehicle {
    constructor(brand: string, public hasCarrier: boolean) {
        super(brand);
    }

    showBikeDetails(): void {
        console.log(`Bike: ${this.brand}, carrier: ${this.hasCarrier ? "Yes" : "No"}`);
    }
}

const car = new Car("Toyota", 4);
car.start();
car.showCarDetails();

const bike = new Bike("Yamaha", true);
bike.start();
bike.showBikeDetails();

export {};
