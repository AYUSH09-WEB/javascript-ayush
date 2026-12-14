const user = {
  name: 'John',
  age: 30,

  welcomeMessage: function() {
    console.log(`Welcome, ${this.name}!`);
    console.log(this);
  }


}

//  user.welcomeMessage(); // Output: Welcome, John!
//  user.name = 'Jane';
// user.welcomeMessage(); // Output: Welcome, Jane!


// function naty() {
//   console.log(this);
// }

// naty(); // Output: Window (in browser) or global (in Node.js)

// const depthx = () => {
//     let username = 'Alice';
// console.log(this); // Output: Window (in browser) or global (in Node.js)
// }

// depthx(); // Output: Window (in browser) or global (in Node.js)

// ++++++++++ARROW FUNCTIONS++++++++++
// const addTwo = (num1, num2) => { 
//     return num1 + num2;
// }

// console.log(addTwo(5, 10)); // Output: 15
const multiply = (num1, num2) => num1 * num2;

console.log(multiply(5, 10)); // Output: 50 