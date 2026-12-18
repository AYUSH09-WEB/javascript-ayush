// const userEmail = "ayush@.com";

// if (userEmail) {
//   console.log("You have an email");
// } else {
//   console.log("Please provide an email");
// }   

// // truthy values in JavaScript are: true, 1, "string", [], {}, function(){}

// const userEmail = "";

// if (userEmail) {
//   console.log("You have an email");
// } else {
//   console.log("Please provide an email");
// }   

// falsy values in JavaScript are: false, 0, "", null, undefined, NaN


const emptyObject = {};

if (emptyObject) {
  console.log("This is truthy");
} else {
  console.log("This is falsy");
}   


// NULLISH COALESCING OPERATOR (??) - It returns the right-hand side operand when the left-hand side operand is null or undefined, otherwise it returns the left-hand side operand.

const userEmail = null;

const email = userEmail ?? "No email provided";

console.log(email); // Output: "No email provided"

const userName = "John";

const name = userName ?? "No name provided";

console.log(name); // Output: "John"


// TERNARY OPERATOR - It is a shorthand for the if-else statement. It takes three operands: a condition, an expression to execute if the condition is true, and an expression to execute if the condition is false

condition ? expressionIfTrue : expressionIfFalse

const userLoggedIn = true;

const message = userLoggedIn ? "User is logged in" : "User is not logged in";

console.log(message); // Output: "User is logged in"

const userAge = 20;

const ageMessage = userAge >= 18 ? "You are an adult" : "You are a minor";

console.log(ageMessage); // Output: "You are an adult"  