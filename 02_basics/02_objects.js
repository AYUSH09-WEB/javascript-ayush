// // singleton
// object.create(null)

// // object literals
// const JsUser = {
//     name: "Ayush",
//     age: 19,
//     location: "India",
//     isStudent: true,

// }
// console.log(JsUser["name"]); // Output: Ayush
// console.log(JsUser["location"]); // Output: India
// console.log(JsUser["isStudent"]); // Output: true


// JsUser.greet = function() {
//     console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
// };

// JsUser.greet(); // Output: Hello, my name is Ayush and I am 19 years old.       




// const tinderUser = new object() 
const tinderUser = {}

tinderUser.id = "123abc"
tinderUser.name = "Ayush"
tinderUser.isLoggedIn = false

// console.log(tinderUser);

const regularUser = {
    email: "some@gmail.com",
    fullname: {
        userFullName: {
            firstName: "Ayush",
            lastName: "tiwari"
        }
    }
}
// console.log(regularUser.fullname.userFullName.firstName); // Output: Ayush  

const obj1 = {1: "a", 2: "b"}
const obj2 = {3: "c", 4: "d"}

const obj3 = Object.assign({}, obj1, obj2) // merging two objects
//  console.log(obj3); // Output: { '1': 'a', '2': 'b', '3': 'c', '4': 'd' }


const user = {
    name: "Ayush",
    age: 19,
    isLoggedIn: false,
    lastLoginDays: ["Monday", "Friday"]
}
//  console.log(user.lastLoginDays[1]); // Output: Friday



 const course = {
    courseName: "JavaScript",
    price: 999,
    courseInstructor: "Ayush Tiwari"
 }

//  console.log(course.courseInstructor); // Output: Ayush Tiwari      

const {courseInstructor} = course
 console.log(courseInstructor); // Output: Ayush Tiwari
 

 const navbar = {
    logo: "Logo",
    menu: ["Home", "About", "Contact"],
    isLoggedIn: true,
    lastLogin: "2023-06-01"
 }

 const {logo, menu, isLoggedIn, lastLogin} = navbar
//  console.log(logo); // Output: Logo
//  console.log(menu); // Output: [ 'Home', 'About', 'Contact' ]
//  console.log(isLoggedIn); // Output: true
//  console.log(lastLogin); // Output: 2023-06-01


// {

//  name: "Ayush";
//  age: 19;
//  course: "JavaScript";
//  price: 999;

// }


