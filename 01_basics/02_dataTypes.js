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