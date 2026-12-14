/**
 * MULTILEVEL INHERITANCE
 * Manager inherits Employee, and Employee inherits Person.
 */

class Person {
    constructor(public name: string) {}

    introduce(): void {
        console.log(`Name: ${this.name}`);
    }
}

class Employee extends Person {
    constructor(name: string, public employeeId: number) {
        super(name);
    }

    showEmployeeId(): void {
        console.log(`Employee ID: ${this.employeeId}`);
    }
}

class Manager extends Employee {
    constructor(
        name: string,
        employeeId: number,
        public department: string
    ) {
        super(name, employeeId);
    }

    manageTeam(): void {
        console.log(`${this.name} manages the ${this.department} department.`);
    }
}

const manager = new Manager("Ananya", 1042, "Engineering");
manager.introduce();
manager.showEmployeeId();
manager.manageTeam();

export {};
