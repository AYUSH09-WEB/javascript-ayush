const score = 100;
console.log(score); // 100

const balance  = new Number(200);
console.log(balance); // [Number: 200]
// console.log(typeof balance); // object
// console.log(balance.toString().length); // 3

const otherNumber = 234.908

// console.log(otherNumber.toPrecision(4)); // 234.9
// console.log(otherNumber.toFixed(2)); // 234.91

const hundreds = 1000;
// console.log(hundreds.toLocaleString('en-US')); // 1,000
// console.log(hundreds.toLocaleString('de-DE')); // 1.000

// *********************MATHS************************

console.log(Math);
console.log(Math.abs(-5)); // 5
console.log(Math.floor(4.9)); // 4
console.log(Math.ceil(4.1)); // 5
console.log(Math.round(4.5)); // 5
console.log(Math.max(1, 2, 3, 4, 5));
console.log(Math.min(1, 2, 3, 4, 5));
console.log(Math.random()); // 0.123456789
console.log(Math.random() * 10); // 0.123456789 * 10

const max = 10;
const min = 1;

console.log(Math.random() * (max - min) + min); // 1 to 10