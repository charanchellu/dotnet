/**
 * HYBRID INHERITANCE
 * This example combines hierarchical class inheritance with multiple
 * interface implementation. Student and Employee both inherit Person.
 * TeachingAssistant inherits Student and implements two role interfaces.
 * This models a hybrid relationship without attempting multiple class
 * inheritance, which TypeScript does not support.
 */

class Person {
    constructor(public name: string) {}

    showName(): void {
        console.log(`Name: ${this.name}`);
    }
}

class Student extends Person {
    constructor(name: string, public studentId: number) {
        super(name);
    }

    attendClass(): void {
        console.log(`${this.name} is attending class.`);
    }
}

class Employee extends Person {
    constructor(name: string, public employeeId: number) {
        super(name);
    }

    performWork(): void {
        console.log(`${this.name} is performing employee duties.`);
    }
}

interface TeachingRole {
    teach(subject: string): void;
}

interface ResearchRole {
    conductResearch(topic: string): void;
}

class TeachingAssistant extends Student implements TeachingRole, ResearchRole {
    constructor(
        name: string,
        studentId: number,
        public assignedDepartment: string
    ) {
        super(name, studentId);
    }

    teach(subject: string): void {
        console.log(`${this.name} is assisting with ${subject}.`);
    }

    conductResearch(topic: string): void {
        console.log(`${this.name} is researching ${topic}.`);
    }
}

const student = new Student("Ravi", 501);
student.showName();
student.attendClass();

const employee = new Employee("Meera", 9001);
employee.showName();
employee.performWork();

const assistant = new TeachingAssistant("Kiran", 502, "Computer Science");
assistant.showName();
assistant.attendClass();
assistant.teach("TypeScript");
assistant.conductResearch("Object-Oriented Programming");
console.log(`Assigned department: ${assistant.assignedDepartment}`);

export {};
