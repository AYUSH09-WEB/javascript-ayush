const name = "ayush";
const repoCount = 50;
// console.log(name + repoCount); // ayush50

console.log(`Hello ${name}, you have ${repoCount} repos`); // Hello ayush, you have 50 repos

let gameName = "Pubg";
console.log(`My favorite game is ${gameName}`); // My favorite game is Pubg
gameName = new String("Pubg");


// console.log(gameName.__proto__); // String {constructor: ƒ, anchor: ƒ, big: ƒ, blink: ƒ, bold: ƒ, …}
// console.log(gameName.length)
// console.log(gameName.toUpperCase()); // PUBG
// console.log(gameName.toLowerCase()); // pubg
// console.log(gameName.charAt(2)); // b
// console.log(gameName.indexOf("g")); // 3
// console.log(gameName.substring(0, 3)); // Pub
// 

const anotherGame = "Call of Duty";
console.log(anotherGame);

const newString2 = "    AYUSH    ";
console.log(newString2); //     AYUSH
console.log(newString2.trim()); // AYUSH


const url = "https://www.youtube.com";
console.log(url.replace("https", "http")); // http://www.youtube.com
console.log(url.includes("youtube")); // true
console.log(url.split(".")); // ['https://www', 'youtube', 'com']