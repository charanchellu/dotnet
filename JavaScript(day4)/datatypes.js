// JavaScript Data Types

// 1. Number
let a = 12.5;

// 2. Boolean
let b = false;

// 3. String
let c = "FullStack";

// 4. Null
let d = null;

// 5. BigInt
let e = 9876543212345678901234n;

// 6. Undefined
let f;

// Display values and their data types

console.log(a, typeof a);
console.log(b, typeof b);
console.log(c, typeof c);
console.log(d, typeof d);
console.log(e, typeof e);
console.log(f, typeof f);


// 7. Symbol

let s1 = Symbol("test");
let s2 = Symbol("test");

console.log("Symbol 1:", s1);
console.log("Symbol 2:", s2);

console.log("Are symbols equal?", s1 === s2);
console.log("Symbol Type:", typeof s1);


// Additional demonstrations

// 8. Object
let student = {
    name: "Vijay",
    course: "B.Tech",
    department: "CSE"
};

console.log("Student:", student);
console.log("Object Type:", typeof student);


// 9. Array
let skills = ["Python", "Java", "HTML"];

console.log("Skills:", skills);
console.log("Array Type:", typeof skills);


// 10. Function
function greet() {
    return "Welcome to JavaScript!";
}

console.log(greet());
console.log("Function Type:", typeof greet);


// Important JavaScript behavior

console.log("Type of null:", typeof null);