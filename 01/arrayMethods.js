// let arr = [1, 2];
// console.log("===Length==>", arr.length)
// console.log("===Shift===>", arr.shift());
// console.log("===unShift==>", arr.unshift());
// console.log(arr);


// let arr = [1, 2, 3, 4];
// let newArr = arr.slice(1, 3); // Slices from index 1 to 3 (not inclusive)
// console.log(newArr); // Output: [2, 3]

// let arr = [1, 2, 3, 4];
// console.log(arr.join('-'));
// console.log(arr.reverse());

// let arr = [3, 1, 4, 2];
// arr.sort(); // Output: [1, 2, 3, 4]
// console.log(arr);


// let arr = [1, 2, 3];
// let result = arr.map(x => x * 2);
// console.log(result);


// let arr = [1, 2, 3, 5, 8, 9];
// let result = arr.filter(x => x > 2);
// console.log(result);


// let arr = [1, 2, 3];
// arr.fill(0,1);
// console.log(arr);

// let arr = [1, 2, 3];
// console.log(arr.includes(2));


// let arr = [1, [2,3], [4,5]];
// console.log(arr.flat());


// let arr = [1, 2, 3, 4, 5];
// console.log(arr.flatMap(x => [x, x * 2]));

// console.log(arr.map(x => [x, x * 2]))
// console.log(Array.isArray(arr));
// console.log(arr.copyWithin(0, 2));

// const arr = [1, 2, 3];
// const result = arr.map(x => [x, x * 2]);
// console.log(result);

// let arr = ["a", "b", "c"];
// let iterator = arr.values();
// console.log(iterator.next().value); // Output: "a"


// let str = 'hello';
// let arr = Array.from(str);
// console.log(arr);


// const fruits = ["Banana", "Orange", "Apple", "Mango"];
// console.log(fruits.toString())
// console.log(fruits.at(2))


// console.log(Array.isArray([1,2]));
// console.log(typeof[1,2]);

// const arr = [1, [2, 3], [4]]
// console.log(arr.flat());


// const arr = ["Abc","Xyz","a2z"];
// let arrs = arr.splice(1,1,"Splice")
// console.log(arrs);
// console.log(arr);


// let a = ["a","b","c"];
// console.log(a.splice(1,1,"Baccha"))
<<<<<<< HEAD
// console.log(a);

const products = [
  { name: 'Laptop', price: 1000, tags: ['electronics'] },
  { name: 'Shirt', price: 50, tags: ['clothing'] },
  { name: 'Phone', price: 500, tags: ['electronics'] }
];

// // Find total price of electronics only
// const totalElectronicsCost = products
//   .filter(p => p.tags.includes('electronics')) // 1. Filter electronics
//   .map(p => p.price)                           // 2. Extract prices: [1000, 500]
//   .reduce((sum, price) => sum + price, 0);     // 3. Sum them up

// console.log(totalElectronicsCost); // 1500
=======
// console.log(a);
>>>>>>> 48eddba0e626dce4db1c3c74abcc37d3c4b2ec3e
