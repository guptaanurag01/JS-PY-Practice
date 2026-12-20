// // Even Odd
// function isEven(num) {
//     return (num & 1) === 0;
// }
// console.log(isEven(9))
// console.log(isEven(8))

// //  Formatting Numbers with Units (K, M, B) in JavaScript
// function formatNumber(num) {
//     return num >= 1e9 ? (num / 1e9).toFixed(1) + "B" :
//         num >= 1e6 ? (num / 1e6).toFixed(1) + "M" :
//             num >= 1e3 ? (num / 1e3).toFixed(1) + "K" : num;
// }
// console.log(formatNumber(21000))
// console.log(formatNumber(23000000))
// console.log(formatNumber(29000000000))

// // OTP Generator
// const getOtp = (length = 6) => {
//     let otp = ''
//     for (let i = 0; i < length; i++) {
//         otp += Math.floor(Math.random() * 10)
//     }
//     return otp;
// }
// console.log("OTP:", getOtp())

// let array = [1, 2, 3]
// for (let i = 0; i < array.length; i++) {
//     console.log(array[i])
// }

// function generateToken() {
//     return `${Math.random().toString(36).substring(2)}`;
// }
// const token = generateToken()
// console.log("Generated Token:", token)

// const token = () => {
//     return `${Math.random().toString(36).substring(2)}`
// }
// console.log("Generated Token:", token());


// let arr = [1, 2, 3, 4, 5];
// let res =[];
// for (let i = arr.length - 1; j = 0; i >= 0 ; i--, j++) {
//     //   res.push(arr[i]);
//     res[j] += arr[i]
// }
// console.log(res);


// let arr = [1, 2, 3, 4, 5];
// let res = [];
// for (let i = arr.length - 1, j = 0; i >= 0; i--, j++) {
//   res[j] = arr[i];
// }
// console.log(res);


// function flattenArrayModern(arr) {
//   return arr.flat(Infinity);
// }
// const nestedArr = [1, [2, [3, 4]], 5, [6,[4], 7]];
// console.log(flattenArrayModern(nestedArr)); // Output: [1, 2, 3, 4, 5, 6, 7]




// const nestedArr = [1, [2, [3, 4]], 5, [6,[4], 7]];
// console.log(nestedArr.flat()); // Output: [1, 2, 3, 4, 5, 6, 7]
// console.log(nestedArr.flat(2)); // Output: [1, 2, 3, 4, 5, 6, 7]
// console.log(nestedArr.flat(Infinity)); // Output: [1, 2, 3, 4, 5, 6, 7]


// function flattenArrayRecursive(arr) {
//   let flattened = [];

//   for (let i = 0; i < arr.length; i++) {
//     const element = arr[i];

//     if (Array.isArray(element)) {
//       // If the element is an array, recursively call the function
//       flattened = flattened.concat(flattenArrayRecursive(element));
//     } else {
//       // If it's not an array, just push it to the result
//       flattened.push(element);
//     }
//   }

//   return flattened;
// }

// // // Example usage:
// const nestedArr = [1, [2, [3, 4]], 5, [6, 7]];
// console.log(flattenArrayRecursive(nestedArr)); // Output: [1, 2, 3, 4, 5, 6, 7]


// setTimeout(() => {
//   console.log("setTimeout called After 1 Second");
// }, 1000);


// setInterval(() => {
//   console.log("setInterval called After 1 Second");
// }, 1000);


// function repeat() {
//   setTimeout(() => {
//     console.log("Safe Loop");
//     repeat();
//   }, 1000);
// }
// repeat();



// // const Persons = { Rahul: 18, Raj: 19, Kunal: 9, Abhi: 17, Ajay: 25, Arjun: 68, Brijesh: 32, }; // Print all 1]the persons, who's age is 18 or above 18, in ascending order according to their age // Expected Output // ["Rahul", "Raj", "Ajay", "Brijesh", "Arjun"];
const Persons = {
  Rahul: 18, Raj: 19, Kunal: 9, Abhi: 17, Ajay: 25, Arjun: 68, Brijesh: 32,
};

// const result = Object.entries(Persons).filter(([name, age]) => age >= 18).sort((a, b) => a[1] - b[1]).map(([name]) => name)
// console.log(result);

// const anotherWay = Object.keys(Persons)
// .filter(name => Persons[name] >= 18)
// .sort((a,b)=> Persons[a] - Persons[b]);
// console.log(anotherWay);



// 2] based on last character of name. // Expected Output // ["Brijesh", "Raj", "Rahul", "Arjun", "Ajay"];


// const result2 = Object.entries(Persons)
//   .filter(([name, age]) => age >= 18)
//   .map(([name]) => name)
//   .sort((a, b) => {
//     const lastA = a[a.length - 1];
//     const lastB = b[b.length - 1];
//     return lastA.localeCompare(lastB);
//   })
// console.log(result2);


// const result2 = Object.keys(Persons)
//   .filter(name => Persons[name] >= 18)
//   .sort((a, b) => a.slice(-1).localeCompare(b.slice(-1)));

// console.log(result2);



<<<<<<< HEAD




// // // // // // // // // // // // // // // // // //
// // // // // //  Consistent hashing / // // // // // //
// // // // // // // // // // // // // // // // // //
const crypto = require("crypto");

function hash(value) {
  const h = crypto.createHash("md5").update(value).digest("hex");
  return parseInt(h.substring(0, 8), 16) % 1000;
}

const servers = ["ServerA", "ServerB", "ServerC"];
const ring = [];

servers.forEach((s) => {
  const h = hash(s);
  console.log(`${s} hash = ${h}`);
  ring.push({ server: s, hash: h });
});

ring.sort((a, b) => a.hash - b.hash);

console.log("---------------");

const keys = ["user1", "user2", "user3", "user4", "user5"];

keys.forEach((k) => {
  const keyHash = hash(k);
  console.log(`Key ${k} hash = ${keyHash}`);

  let target = ring.find((n) => keyHash <= n.hash);

  if (!target) {
    target = ring[0];
  }

  console.log(`${k} -> ${target.server}`);
});

=======
// // Find the largest number.
// const findLargestNumbers = (numbers) => {
//   let largestNumber = numbers[0];
//   for(const larg of numbers){
//     if(larg > largestNumber){
//       largestNumber = larg;
//     }
//   }
//   return largestNumber;
// }
// console.log(findLargestNumbers([1, 2, 3, 4, 5, 6, 7, 8, 9]));


const largestNumber = (numbers) => numbers.reduce((largestNumber, currentNumber) => currentNumber > largestNumber ? currentNumber : largestNumber);
console.log(largestNumber([1, 2, 3, 4, 5, 6, 7, 8, 9]));

// const findLargestNumbers = (numbers) => {
//   return Math.max(...numbers);
// }
// console.log(findLargestNumbers(1,2,3,4,5,6,7,8,9));
>>>>>>> 48eddba0e626dce4db1c3c74abcc37d3c4b2ec3e
