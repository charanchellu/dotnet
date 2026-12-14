// ========================================
// JAVASCRIPT HOISTING
// ========================================


// 1. HOISTING WITH VAR

console.log("----- VAR HOISTING -----");

// Accessing variable before declaration
console.log("Before Declaration:", studentName);

// Variable declaration
var studentName = "Vijay Perecharla";

console.log("After Declaration:", studentName);


// 2. HOISTING WITH LET

console.log("----- LET HOISTING -----");

try {

    // Accessing variable before declaration
    console.log(studentAge);

}
catch (error) {

    console.log("Before Declaration:", error.name);

}

// Variable declaration
let studentAge = 21;

console.log("After Declaration:", studentAge);


// 3. HOISTING WITH CONST

console.log("----- CONST HOISTING -----");

try {

    // Accessing variable before declaration
    console.log(collegeName);

}
catch (error) {

    console.log("Before Declaration:", error.name);

}

// Variable declaration
const collegeName = "SRGEC";

console.log("After Declaration:", collegeName);