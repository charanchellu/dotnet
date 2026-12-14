// ========================================
// JAVASCRIPT ARRAYS AND ARRAY METHODS
// ========================================


// 1. Creating an Array

let arr = [5, 15, 25, "JavaScript", true, null];

console.log("Original Array:", arr);


// 2. Accessing Array Elements

console.log("Element at Index 3:", arr[3]);
console.log("First Element:", arr[0]);


// 3. Creating Array using Constructor

const nums = new Array(100, 200, 300);

console.log("Array Constructor:", nums);


// 4. Array Length

let marks = [50, 60, 70, 80];

console.log("Original Marks:", marks);
console.log("Array Length:", marks.length);


// ========================================
// BASIC ARRAY METHODS
// ========================================


// 5. push() - Adds elements at the end

console.log("Before Push:", marks);

marks.push(90, 95);

console.log("After Push:", marks);


// 6. pop() - Removes the last element

console.log("Before Pop:", marks);

marks.pop();

console.log("After Pop:", marks);


// 7. unshift() - Adds elements at beginning

console.log("Before Unshift:", marks);

marks.unshift(10, 20);

console.log("After Unshift:", marks);


// 8. shift() - Removes the first element

console.log("Before Shift:", marks);

marks.shift();

console.log("After Shift:", marks);


// 9. splice() - Adding elements

console.log("Before Splice Addition:", marks);

marks.splice(2, 0, 55, "pass");

console.log("After Splice Addition:", marks);


// 10. splice() - Replacing elements

marks.splice(1, 3, "new");

console.log("After Splice Replacement:", marks);


// 11. splice() - Removing elements

marks.splice(1, 1);

console.log("After Splice Removal:", marks);


// 12. slice() - Extracting array elements

let list = [1, 2, 3, 4, 5];

console.log("Original List:", list);

console.log("Slice Result:", list.slice(1, 4));

console.log("Original List After Slice:", list);


// 13. join() - Converting array into string

console.log("Join Result:", list.join("-"));


// 14. includes() - Checking element existence

console.log("Is 3 Present?", list.includes(3));


// ========================================
// STUDENT INFORMATION ARRAY
// ========================================


// Creating an array containing 10 students

let students = [
    "Vijay",
    "Rahul",
    "Priya",
    "Kiran",
    "Arjun",
    "Sneha",
    "Ravi",
    "Anjali",
    "Manoj",
    "Divya"
];

console.log("Original Student List:", students);


// ========================================
// REMAINING ARRAY METHODS
// ========================================


// 15. indexOf() - Finding element position

console.log("Index of Kiran:", students.indexOf("Kiran"));


// 16. includes() - Checking student existence

console.log("Is Vijay Present?", students.includes("Vijay"));


// 17. concat() - Combining two arrays

let newStudents = ["Kavya", "Karthik"];

console.log("First Array:", students);
console.log("Second Array:", newStudents);

let combinedStudents = students.concat(newStudents);

console.log("After Concat:", combinedStudents);


// 18. reverse() - Reversing array elements

let reversedStudents = [...students];

console.log("Before Reverse:", reversedStudents);

reversedStudents.reverse();

console.log("After Reverse:", reversedStudents);


// 19. sort() - Sorting array elements

let sortedStudents = [...students];

console.log("Before Sort:", sortedStudents);

sortedStudents.sort();

console.log("After Sort:", sortedStudents);


// 20. forEach() - Accessing each student

console.log("Student Names using forEach:");

students.forEach(function(name, index) {

    console.log(index + 1, name);

});


// 21. map() - Converting names into uppercase

let upperCaseStudents = students.map(function(name) {

    return name.toUpperCase();

});

console.log("Uppercase Student Names:", upperCaseStudents);


// 22. filter() - Filtering student names

let filteredStudents = students.filter(function(name) {

    return name.length > 5;

});

console.log("Students with names longer than 5 characters:",
    filteredStudents);


// 23. find() - Finding a particular student

let foundStudent = students.find(function(name) {

    return name.startsWith("S");

});

console.log("First Student Starting with S:", foundStudent);


// ========================================
// ARRAY LOOPING
// ========================================

console.log("Array Elements using For...of:");

for (let item of list) {

    console.log(item);

}

// ========================================
// JAVASCRIPT INTRODUCTION & TOKENS
// ========================================


// 1. IDENTIFIERS
// Identifiers are names given to variables,
// functions, classes and other elements.

console.log("----- IDENTIFIERS -----");

let studentNameToken = "Vijay";
let studentAgeToken = 21;

function displayStudentToken() {
    console.log("Student Name:", studentNameToken);
    console.log("Student Age:", studentAgeToken);
}

console.log("Identifier 1:", studentNameToken);
console.log("Identifier 2:", studentAgeToken);

displayStudentToken();


// 2. KEYWORDS
// Keywords are reserved words having special
// meanings in JavaScript.

console.log("----- KEYWORDS -----");

const collegeToken = "SRGEC";

function checkStudentToken() {

    let attendanceToken = 85;

    if (attendanceToken >= 75) {
        return "Eligible";
    } else {
        return "Not Eligible";
    }

}

console.log("College:", collegeToken);
console.log("Attendance Status:", checkStudentToken());

console.log("Keywords used: const, function, let, if, else, return");


// 3. LITERALS
// Literals are fixed values written directly
// in JavaScript code.

console.log("----- LITERALS -----");

let numberLiteral = 100;
let stringLiteral = "JavaScript";
let booleanLiteral = true;
let nullLiteral = null;

console.log("Number Literal:", numberLiteral);
console.log("String Literal:", stringLiteral);
console.log("Boolean Literal:", booleanLiteral);
console.log("Null Literal:", nullLiteral);


// 4. OPERATORS
// Operators perform operations on values
// and variables.

console.log("----- OPERATORS -----");

let firstNumberToken = 20;
let secondNumberToken = 10;

// Arithmetic Operator
console.log("Addition:", firstNumberToken + secondNumberToken);
console.log("Subtraction:", firstNumberToken - secondNumberToken);
console.log("Multiplication:", firstNumberToken * secondNumberToken);

// Assignment Operator
let resultToken = 50;
resultToken += 10;

console.log("Assignment Result:", resultToken);

// Comparison Operator
console.log("Greater Than:", firstNumberToken > secondNumberToken);
console.log("Equality:", firstNumberToken === secondNumberToken);

// Logical Operator
console.log("Logical AND:", true && false);
console.log("Logical OR:", true || false);


// 5. SEPARATORS
// Separators separate different elements
// in JavaScript statements and expressions.

console.log("----- SEPARATORS -----");

console.log("Parentheses: ()");
console.log("Curly Braces: {}");
console.log("Square Brackets: []");
console.log("Comma: ,");
console.log("Semicolon: ;");
console.log("Dot: .");

let studentDetailsToken = {
    name: "Vijay",
    age: 21
};

console.log("Student Name:", studentDetailsToken.name);


// 6. COMMENTS
// Comments explain the code.
// JavaScript ignores comments during execution.

// This is a single-line comment.

/*
    This is a multi-line comment.
    It can contain multiple lines.
*/

console.log("----- COMMENTS -----");

console.log("Single-line and multi-line comments demonstrated.");
// ========================================
// STUDENT INFORMATION MANAGEMENT SYSTEM
// ========================================


// 1. Student Information Stored in Array of Objects

let studentRecords = [

    {
        rollNo: "101",
        name: "Vijay",
        course: "CSE AI & ML",
        marks: 85
    },

    {
        rollNo: "102",
        name: "Rahul",
        course: "CSE",
        marks: 78
    },

    {
        rollNo: "103",
        name: "Priya",
        course: "CSE",
        marks: 92
    }

];

console.log("Initial Student Records:", studentRecords);


// 2. Accessing HTML Elements

const studentForm = document.getElementById("studentForm");
const studentTable = document.getElementById("studentTable");
const searchStudent = document.getElementById("searchStudent");
const message = document.getElementById("message");


// Run the application only when its form exists.
// This also allows script.js to be used by array.html.

if (studentForm) {

    // 3. Display Student Records

    function displayStudents(records) {

        studentTable.textContent = "";

        if (records.length === 0) {

            const row = document.createElement("tr");
            const cell = document.createElement("td");

            cell.colSpan = 5;
            cell.textContent = "No students found";

            row.appendChild(cell);
            studentTable.appendChild(row);

            return;
        }

        records.forEach(function(student) {

            const row = document.createElement("tr");

            const values = [
                student.rollNo,
                student.name,
                student.course,
                student.marks
            ];

            values.forEach(function(value) {

                const cell = document.createElement("td");
                cell.textContent = value;

                row.appendChild(cell);

            });

            const actionCell = document.createElement("td");

            const deleteButton = document.createElement("button");

            deleteButton.textContent = "Delete";
            deleteButton.dataset.rollNo = student.rollNo;

            actionCell.appendChild(deleteButton);
            row.appendChild(actionCell);

            studentTable.appendChild(row);

        });

    }


    // 4. Add New Student

    studentForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const rollNumber = document.getElementById("rollNo").value.trim();

        const name = document.getElementById("studentName").value.trim();

        const course = document.getElementById("course").value.trim();

        const marks = Number(document.getElementById("marks").value);


        // Check duplicate roll number

        const duplicate = studentRecords.find(function(student) {

            return student.rollNo === rollNumber;

        });

        if (duplicate) {

            message.textContent = "Roll number already exists!";
            return;

        }


        // Validate marks

        if (marks < 0 || marks > 100 || !Number.isFinite(marks)) {

            message.textContent = "Enter marks between 0 and 100.";
            return;

        }


        // Create Student Object

        const newStudent = {

            rollNo: rollNumber,
            name: name,
            course: course,
            marks: marks

        };


        // Add Student to Array

        studentRecords.push(newStudent);

        console.log("Updated Student Records:", studentRecords);

        message.textContent = "Student added successfully!";

        studentForm.reset();

        displayStudents(studentRecords);

    });


    // 5. Search Students

    searchStudent.addEventListener("input", function() {

        const searchValue = searchStudent.value.toLowerCase();

        const filteredRecords = studentRecords.filter(function(student) {

            return student.name.toLowerCase().includes(searchValue) ||
                   student.rollNo.toLowerCase().includes(searchValue);

        });

        displayStudents(filteredRecords);

    });


    // 6. Delete Student

    studentTable.addEventListener("click", function(event) {

        if (event.target.tagName === "BUTTON") {

            const rollNumber = event.target.dataset.rollNo;

            studentRecords = studentRecords.filter(function(student) {

                return student.rollNo !== rollNumber;

            });

            console.log("After Deletion:", studentRecords);

            message.textContent = "Student deleted successfully!";

            displayStudents(studentRecords);

        }

    });


    // 7. Initial Display

    displayStudents(studentRecords);

}   