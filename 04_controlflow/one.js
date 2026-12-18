// //     IF Statement

//     if (true) {
//         console.log("This is true");
//     }

//     if (false) {
//         console.log("This is false");
//     }

//     const userLoggedIn = true;

//     if (userLoggedIn) {
//         console.log("User is logged in");
//     }else  {
//         console.log("User is not logged in");   
//     }

const score = 100;

// if (score > 90) {
//     const power = "flying";
//     console.log(`You have ${power} power`);
// }else if (score > 80) {
//     const power = "invisibility";
//     console.log(`You have ${power} power`);
// }else if (score > 70) {
//     const power = "super strength";
//     console.log(`You have ${power} power`);
// }else {
//     const power = "no power";
//     console.log(`You have ${power} power`);
// }       

// const balance = 1000;

// if (balance > 500) {
//     console.log("You have enough balance");
// }else if (balance > 100) {
//     console.log("You have some balance");
// }else {
//     console.log("You have low balance");
// }       


const userLoggedIn = true;
const debitcard = true;

if (userLoggedIn && debitcard) {
    console.log("You can make a purchase");
}else if (userLoggedIn && !debitcard) {
    console.log("You need to add a debit card");
}else {
    console.log("You need to log in");
}
