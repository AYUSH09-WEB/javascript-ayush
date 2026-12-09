function myname() {
    console.log("A");
    console.log("Y");
    console.log("U");
    console.log("S");
    console.log("H");
}

// myname() // calling the function


function addTWOnumbers(num1, num2) {
    console.log(num1 + num2);
}

// addTWOnumbers(5, 10) // calling the function 
 
function addThreeNumbers(num1, num2, num3) {
     let result = num1 + num2 + num3;
        return result;
    }   

    // const result = addThreeNumbers(5, 10, 15); // calling the function
    // console.log(result);

    function loginUserMessage(username, password) {
        return `Hi ${username}, you are logged in with the password ${password}`;
    }
    
 const loginMessage = loginUserMessage("ayush", "1234");
// console.log(loginMessage);

function calculateCartPrice(...num1) {
return num1
}
// console.log(calculateCartPrice(100, 200, 300, 400, 500)); // calling the function   

const user = {
    username: "ayush",
    price: 100,
    price2: 200,
}

function handleObject(obj) {
    console.log(`Hi ${obj.username}, your total price is ${obj.price + obj.price2}`);
}

handleObject(user) // calling the function


const myArray = [1, 2, 3, 4, 5];

function handleArray(arr) {
console.log(`The first element is ${arr[0]} and the last element is ${arr[arr.length - 1]}`);
}

handleArray(myArray) // calling the function