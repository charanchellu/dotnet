// JavaScript Variables

// 1. Using var
var studentName = "Vijay";
console.log("Initial Name:", studentName);

// Reassigning the variable
studentName = "Vijay Perecharla";
console.log("Updated Name:", studentName);

// var allows redeclaration
var studentName = "Vijay P";
console.log("Redeclared Name:", studentName);


// 2. Using let
let age = 20;
console.log("Initial Age:", age);

// Reassigning let variable
age = 21;
console.log("Updated Age:", age);


// 3. Using const
const college = "SRGEC";
console.log("College Name:", college);

// const variables cannot be reassigned
// college = "Another College"; // This produces an error
// ========================================
// 4. DIFFERENCE BETWEEN var, let AND const
// ========================================
// console.log("----- VARIABLE DIFFERENCES -----");


// VAR - Allows redeclaration and reassignment

var studentClass = "CSE";

var studentClass = "CSE AI & ML";

studentClass = "Computer Science";

console.log("Var Result:", studentClass);


// LET - Allows reassignment but not redeclaration
// within the same scope

let studentMarks = 85;

studentMarks = 95;

console.log("Let Result:", studentMarks);


// CONST - Does not allow reassignment

const university = "JNTUK";

console.log("Const Result:", university);


// ========================================
// 5. BLOCK SCOPE
// ========================================

console.log("----- BLOCK SCOPE -----");

{
    var blockVar = "Var inside block";

    let blockLet = "Let inside block";

    const blockConst = "Const inside block";

    console.log(blockVar);
    console.log(blockLet);
    console.log(blockConst);
}

// var can be accessed outside the block

console.log("Var outside block:", blockVar);

// let and const cannot be accessed outside the block

console.log("Let outside block:", typeof blockLet);

console.log("Const outside block:", typeof blockConst);


// ========================================
// 6. FUNCTION SCOPE
// ========================================

console.log("----- FUNCTION SCOPE -----");

function demonstrateFunctionScope() {

    var functionVar = "Function scoped var";

    let functionLet = "Function scoped let";

    const functionConst = "Function scoped const";

    console.log(functionVar);
    console.log(functionLet);
    console.log(functionConst);

}

demonstrateFunctionScope();

// Variables declared inside the function
// cannot be accessed outside it.

console.log("Outside Function:", typeof functionVar);


// ========================================
// 7. CONST WITH OBJECTS
// ========================================

console.log("----- CONST WITH OBJECTS -----");

const studentProfile = {
    name: "Vijay",
    age: 21
};

// Modifying object properties is allowed

studentProfile.age = 22;

console.log("Updated Student Profile:", studentProfile);