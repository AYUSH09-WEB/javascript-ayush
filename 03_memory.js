// STACK (PRIMITIVE) MEMORY , HEAP (REFERENCE) MEMORY
let myname = "ayush"
let anotherName = myname
console.log(myname); // ayush
console.log(anotherName); // ayush

myname = "ayush tiwari"
console.log(myname); // ayush tiwari
let user = {
    email: "user@example.com", 
    upi: "user@upi"
}
let anotherUser = user
console.log(user); // { email: 'user@example.com', upi: 'user@upi' }
console.log(anotherUser); // { email: 'user@example.com', upi: 'user@upi' }
