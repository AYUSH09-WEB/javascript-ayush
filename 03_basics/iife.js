// IIFE (Immediately Invoked Function Expression)
 

(function() {
    // This code runs immediately after it's defined
    console.log("This is an IIFE!");
    
    // You can define variables and functions here without polluting the global scope
    var privateVariable = "I am private";
    
    function privateFunction() {
        console.log(privateVariable);
    }
    
    // Call the private function
    privateFunction();
})();   

console.log(typeof privateVariable); // Output: undefined
(function() {
    console.log("This is another IIFE!");
})();

( () => {
    console.log("This is an arrow function IIFE!");
})();   