let a = 10
const b = 20
var c = 30

if (true) {
    let a = 100
    const b = 200
    var c = 300

    // console.log("Inside the block", a, b, c)
}
for (let i = 0; i < 5; i++) {
//     console.log("Inside the loop", i)
 }

// console.log("Outside the block", a, b, c)   


if (true) {
    const username = "Ayush"
    if (username === "Ayush") {
        const website = "ayushtiwari.com"
    console.log(username + website) // Output: Ayushayushtiwari.com
    }
    // console.log(website) // Output: ReferenceError: website is not defined
}
// console.log(username) //    Output: ReferenceError: username is not defined


// ++++++++++++INTERESTING EXAMPLE OF SCOPE+++++++++++++++

function addone(num){
    return num + 1

}
addone(5) // Output: 6

const addtwo = function(num){
    return num + 2
}
console.log(addtwo(5)) // Output: 7