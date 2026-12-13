let a = 10
const b = 20
var c = 30

if (true) {
    let a = 100
    const b = 200
    var c = 300

    console.log("Inside the block", a, b, c)
}
for (let i = 0; i < 5; i++) {
    console.log("Inside the loop", i)
}

console.log("Outside the block", a, b, c)   