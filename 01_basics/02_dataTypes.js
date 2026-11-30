"use strict";
// treat all js code as newer version
// alert(3 +2); we are using nodejs , not browser, so alert will not work here
console.log(3 + 2); // use console.log instead of alert

let name = "AYUSH"; // string
let age = 20; // number
let isStudent = true; // boolean
// null; // null
// undefined; // undefined
// symbol; // symbol






// object; // object
console.log(typeof isStudent); // boolean


// coversion of datatypes
let score = "123abcd"
console.log(typeof score); // string
let valueInNumber = Number(score)
console.log( valueInNumber); // NaN


    // '33' => 33
    // '33.99' => 33.99
    // 'hello' => NaN
    // 1=> true , 0 => false
    // "" => false , "ayush" => true




//  ************************OPERATIONS ON DATA TYPES************************
// let value = 3
// let negValue = -value
// console.log(negValue); // -3
// console.log(2 ** 3); // 8
// console.log(5 % 2); // 1
// console.log(2 + 3 * 5); // 17


// let str1 = "ayush"
// let str2 = "tiwari"
// console.log(str1 + str2);
// console.log(1 + "2");
// console.log("1" + 2);
// console.log("1" + 2 + 2);  

console.log(+true); // 1
console.log(+false); // 0
console.log(+""); // 0
console.log(+"ayush"); // NaN

let num1, num2, num3
num1 = num2 = num3 = 2+9

let gameCounter = 100
gameCounter++
console.log(gameCounter); // 101
gameCounter--
console.log(gameCounter); // 100

// *********************COMPARISON OPERATORS*********************
// let a = 2
// let b = "2"  
// console.log(a == b); // true
// console.log(a === b); // false
// console.log(a != b); // false
// console.log(a !== b); // true   



  // PRIMITIVE DATA TYPES
  // 1. Number
  // 2. String
  // 3. Boolean
  // 4. Null
  // 5. Undefined
  // 6. Symbol
//   BIGINT
const primitiveScore = 100
const scorevalue =100.00

const isLoggedIn = false
const outsideTemp = null
let userEmail; // undefined

const id = Symbol('123')
const anotherId = Symbol('123')
console.log(id === anotherId); // false
const bigNumber = 1234567890123456789012345678901234567890n


  // REFERENCE DATA TYPES (NON-PRIMITIVE DATA TYPES)
  // 1. Object
  let myObj = {
    name: "ayush",
    age: 20,
  }
  console.log(myObj.name); // ayush
  console.log(myObj.age); // 20

  // 2. Array

   const heros = ["krishh", "naagraj", "batman", "superman"]

 // 3. Function

const myFunction = function() {
  console.log("hello world");
}
myFunction() // hello world

console.log(typeof myFunction); // function
