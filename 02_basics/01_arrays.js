const myArr = [1, 2, 3, 4, 5];

// Accessing elements in the array
console.log(myArr[0]); // Output: 1
console.log(myArr[2]); // Output: 3

// Modifying elements in the array
myArr[1] = 20;
console.log(myArr); // Output: [1, 20, 3, 4, 5]

// Adding elements to the array
myArr.push(6 , 7);
console.log(myArr); // Output: [1, 20, 3, 4, 5, 6, 7]

// Removing elements from the array
myArr.pop();
console.log(myArr); // Output: [1, 20, 3, 4, 5, 6]

// Finding the length of the array
console.log(myArr.length); // Output: 6

// Iterating over the array
for (let i = 0; i < myArr.length; i++) {
    console.log(myArr[i]);
}

myArr.unshift(0); // Adding an element at the beginning
console.log(myArr); // Output: [0, 1, 20, 3, 4, 5, 6]

myArr.shift(); // Removing the first element
console.log(myArr); // Output: [1, 20, 3, 4, 5, 6]

// Finding the index of an element
console.log(myArr.indexOf(3)); // Output: 2

// Checking if an element exists in the array
console.log(myArr.includes(4)); // Output: true
console.log(myArr.includes(10)); // Output: false

// Slicing the array
const newArr = myArr.slice(1, 4);
console.log(newArr); // Output: [20, 3, 4]

// Concatenating arrays
const anotherArr = [7, 8, 9];
const combinedArr = myArr.concat(anotherArr);
console.log(combinedArr); // Output: [1, 20, 3, 4, 5, 6, 7, 8, 9]

// Reversing the array
const reversedArr = myArr.reverse();
console.log(reversedArr); // Output: [6, 5, 4, 3, 20, 1]


const marvelHeroes = ['Iron Man', 'Captain America', 'Thor', 'Hulk', 'Black Widow'];

const dcHeroes = ['Batman', 'Superman', 'Wonder Woman', 'Flash', 'Aquaman'];

// Merging two arrays
const allHeroes = marvelHeroes.concat(dcHeroes);
console.log(allHeroes); // Output: ['Iron Man', 'Captain America', 'Thor', 'Hulk', 'Black Widow', 'Batman', 'Superman', 'Wonder Woman', 'Flash', 'Aquaman']

const allHeroesSpread = [...marvelHeroes, ...dcHeroes];
console.log(allHeroesSpread); // Output: ['Iron Man', 'Captain America', 'Thor', 'Hulk', 'Black Widow', 'Batman', 'Superman', 'Wonder Woman', 'Flash', 'Aquaman']


console.log(Array.isArray(marvelHeroes)); // Output: true
console.log(Array.isArray('Not an array')); // Output: false