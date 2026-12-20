// function myFunc(theObject) {
//   theObject.make = "Toyota";
// }

// const myCar = {
//   make: "Honda",
//   model: "Accord",
//   year: 1998,
// };

// console.log(myCar.make); // "Honda"
// myFunc(myCar);
// console.log(myCar.make); // "Toyota"

// function fact(n) {
//   if (n === 0 || n === 1) {
//     return 1;
//   }
//   return n * fact(n -1)
// }
// console.log('%cmnd.js:21 fact 5', 'color: #007acc;', fact(5));

// console.log(square(5))
// function square(n) {
//   return n * n;
//

<<<<<<< HEAD
// let a = 5 + 5;
// console.log(a)
// let ab = "5" + "5";
// console.log(ab)
// console.log(eval(ab))

// var x;
// console.log(x === undefined); // true
// x = 3;

// (function () {
//     var x;
//     console.log(x); // undefined
//     x = "local value";
// })();
=======

// // Print Hello Without using any loop.
// function printHello(n) {
//   if (n === 0) return;
//   console.log("Hello");
//   printHello(n - 1);
// }
// printHello(10);

// Array(10).fill().forEach(() => console.log("Hello"));

// console.log("Hello\n".repeat(10));
>>>>>>> 48eddba0e626dce4db1c3c74abcc37d3c4b2ec3e




<<<<<<< HEAD
// const my_arr = ["a", "b", "c", "d", "e"];
// my_arr.push("JS")
// my_arr[1] = "JS"
// const res = my_arr[4]
// console.log(my_arr.pop())
// console.log(my_arr.slice(1, 4))
// console.log(res)


// let val = (+"1.1")+ (+"1.1")
// console.log(val)

// const re = /ab+c/;
// console.log(re.test("abbbbc")); // true
// console.log(re.test("abc"));


// console.log("Hello World".toUpperCase());
// const home = "c:\\temp";
// console.log(home);
=======

function printHello(n, current = 1) {
  if (current >= n) return;
  console.log(`Hello ${current}`); printHello(n, current + 1);
}
printHello(10);
>>>>>>> 48eddba0e626dce4db1c3c74abcc37d3c4b2ec3e
