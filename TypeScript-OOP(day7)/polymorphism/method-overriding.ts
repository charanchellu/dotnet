/**
 * METHOD OVERRIDING - RUNTIME POLYMORPHISM
 * Programmer and Manager override the displayDetails() method from Employee.
 */

class Employee {
    constructor(
        public name: string,
        public employeeId: number
    ) {}

    displayDetails(): void {
        console.log(`Employee: ${this.name} | ID: ${this.employeeId}`);
    }
}

class Programmer extends Employee {
    constructor(name: string, employeeId: number, public primaryLanguage: string) {
        super(name, employeeId);
    }

    override displayDetails(): void {
        console.log(
            `Programmer: ${this.name} | ID: ${this.employeeId} | Language: ${this.primaryLanguage}`
        );
    }
}

class Manager extends Employee {
    constructor(name: string, employeeId: number, public teamSize: number) {
        super(name, employeeId);
    }

    override displayDetails(): void {
        console.log(
            `Manager: ${this.name} | ID: ${this.employeeId} | Team size: ${this.teamSize}`
        );
    }
}

// A base-class reference can hold objects of its child classes.
const employees: Employee[] = [
    new Employee("Aarav", 1001),
    new Programmer("Diya", 1002, "TypeScript"),
    new Manager("Kabir", 1003, 8)
];

// The overridden method is selected at runtime based on each object's type.
for (const employee of employees) {
    employee.displayDetails();
}

export {};
