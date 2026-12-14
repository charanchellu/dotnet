// JavaScript Operators

let a = 12;
let b = 5;


// 1. Arithmetic Operators

console.log("Addition:", a + b);

console.log("Subtraction:", a - b);

console.log("Multiplication:", a * b);

console.log("Division:", a / b);

console.log("Modulus:", a % b);

console.log("Exponentiation:", 3 ** 2);


// 2. Bitwise Operators

console.log("Bitwise XOR:", 6 ^ 3);

console.log("Right Shift:", 8 >> 2);

console.log("Left Shift:", 1 << 4);


// 3. Comparison Operators

console.log("Greater Than:", a > b);

console.log("Less Than:", a < b);

console.log("Equal:", a == b);

console.log("Strict Equal:", a === b);


// 4. Logical Operators

console.log("Logical AND:", true && false);

console.log("Logical OR:", true || false);

console.log("Logical NOT:", !true);


// 5. Ternary Operator

let num = 15;

let result = num % 2 === 0 ? "Even" : "Odd";

console.log("Number Result:", result);


// 6. Dynamic Typing

let x = 50;

console.log("Initial Value:", x);

x = true;

console.log("Boolean Value:", x);

x = "Hello JavaScript";

console.log("String Value:", x);


// 7. Class and Static Method

class Student {

    static getName() {
        return "Vijay Perecharla";
    }

}

console.log("Student Name:", Student.getName());


// 8. Function

function show() {
    console.log("Hello JavaScript!");
}

show();