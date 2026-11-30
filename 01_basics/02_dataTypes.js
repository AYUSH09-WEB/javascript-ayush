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
console.log(typeof isStudent); //


// coversion of datatypes
let score = "123abcd"
console.log(typeof score); // number
let valueInNumber = Number(score)
console.log( valueInNumber); // number


// '33' => 33
// '33.99' => 33.99
// 'hello' => NaN
// 1=> true , 0 => false
// "" => false , "ayush" => true