// // 1. Capitalize the first letter of a string

// Question: Write a function that capitalizes the first letter of a string. Input "javascript" gives "Javascript".
// Your four approaches are str[0] with slice(1), charAt(0), a loop, and an arrow function.


// let str = "javascript";
// console.log(str[0].toUpperCase() + str.slice(1));

// let result = str.charAt(0).toUpperCase() + str.slice(1);
// console.log(result);

// let out = str[0].toUpperCase();
// for (let i = 1; i < str.length; i++) {
//     out += str[i];
// }
// console.log(out);

// const cap = (s) => s[0].toUpperCase() + s.slice(1);
// console.log(cap(str));



// // 2. Convert an array to an object keyed by id

// Question: Given an array of user objects, convert it into an object where each key is the user's id and each value is the user object.
// Expected output: { 1: {id:1, name:"john", ...}, 2: {...}, 3: {...} }.
// This is also asked as "Index an array by a property" or "Array to lookup map".

// const users = [
//     { id: 1, name: "john", age: 34 },
//     { id: 2, name: "jane", age: 28 },
//     { id: 3, name: "bob", age: 45 },
// ];
// const obj = {};

// for(let usr of users){
//     obj[usr.id] = usr;
// }
// console.log(obj);


//  //  3. Closure counter

// Question: Write a function that returns a counter function. Each call to the returned function should increase the count by 1 and return it. The count must stay private.
// Expected output: 1, 2, 3. This is the classic "Closures" / "Create a counter using closure" question.

// const outerFn = () => {
//     let count = 0;
//     return innerFn = () => {
//         count++;
//         return count;
//     }
// }
// const counter = outerFn();
// console.log(counter());
// console.log(counter());
// console.log(counter());


// // 4. this binding with bind()

// Question: What does number.sum.bind(number)() print, and why is bind needed? What would happen if you extracted sum into a variable and called it without bind?
// Expected output: 3. Without bind, this is lost and the result is NaN. This tests "this keyword and bind/call/apply".
// const number = {
//     x:1,
//     y:2,
//     sum(){
//         return this.x + this.y;
//     }
// }
// const result = number.sum.bind(number);
// console.log(result());


// // 5. Move Zeroes (LeetCode 283)

// Question: Given an array nums, move all 0s to the end while keeping the relative order of the non-zero elements. Do it in place.
// Input [0,1,0,3,12] gives [1,3,12,0,0].
// The problem name is "Move Zeroes", and your solution uses two pointers.

// function moveZeroes(nums) {
//     let j = 0;
//     for (let i = 0; i < nums.length; i++) {
//         if (nums[i] !== 0) {
//             [nums[i], nums[j]] = [nums[j], nums[i]];
//             j++;
//         }
//     }
//     return nums;
// }
// console.log(moveZeroes([0, 1, 0, 3, 12]));

// // 6. arguments object in strict vs non-strict mode

// Question: What is the output of this code, and how does "use strict" change it?

// "use strict";
// function sum(a, b) {
//   ((a = 10), (b = 20));
//   return arguments[0] + arguments[1];
// }
// console.log(sum(2, 3));



// function nothing() {
// return x =1,[],{} //  this will return the last value which is {} in this case


//  //7. Automatic Semicolon Insertion (ASI)

// Question: What does nothing() return, and why?
// return 
// { age: 20 } // after return statement if we put a new line then it will return undefined because of automatic semicolon insertion
// }
// console.log(nothing()); // undefined in strict mode, window in non-strict mode



// // 8. Remove duplicates from an array

// Question: Given ["apple","banana","cherry","apple","banana","apple"], return an array with the duplicates removed.
// Expected output: ["apple","banana","cherry"].
// Your approaches are Set, reduce with includes, and filter with indexOf. The problem name is "Remove duplicates from an array" or "Get unique values".
const fruits = ["apple", "banana", "cherry","apple","banana","apple"];
// const uniqueFruits = [...new Set(fruits)];
// console.log(uniqueFruits);

// const uniqueFruits = fruits.reduce((acc, fruit) => {
//     if (!acc.includes(fruit)) {
//         acc.push(fruit);
//     }
//     return acc;
// }, []);
// console.log(uniqueFruits);


// // 9. Count occurrences of each item

// Question: Given the same fruits array, return an object with the count of each fruit.
// Expected output: { apple: 3, banana: 2, cherry: 1 }.
// This is the "Frequency counter" or "Count occurrences using reduce" problem.

// const uniqueFruits = fruits.filter((fruit, index) => {
//     return fruits.indexOf(fruit) === index;
// });
// console.log(uniqueFruits);

// const result = fruits.reduce((acc, fruit) => {   // count the occurrences of each fruit
//     acc[fruit] = (acc[fruit] || 0) + 1;      // if the fruit is already in the accumulator, increment its count, otherwise initialize it to 1
//     return acc;                         // return the accumulator for the next iteration
// }, {});
// console.log(result);




// const a = {};
const b = { key: "b" };
const c = { key: "c" };

// a[b] = 123;
// a[c] = 456;
// console.log(a[b]); // 456


const a = new Map();
a.set(b, 123);
a.set(c, 456);
console.log(a.get(b)); // 123