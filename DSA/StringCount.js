// function charCount(str){
//     let result = {};
//         for (let i = 0; i < str.length; i++) {
//             let char = str[i].toLowerCase() ;
//             if(result[char] > 0){
//                 result[char]++
//             }
//             else{
//             result[char] = 1
//             }
//         }
//     return result;
// }
// charCount("Hello")

// const charCount = (str) =>{
//     var obj = {};
//     for(let char of str){
//         char.toLowerCase()
//         if(/[a-z0-9]/.test(char)){
//             if(obj[char] > 0){
//                 obj[char]++
//             }else{
//                 obj[char] = 1;
//             }
//         }
//     }
//     return obj;
// }
// charCount("Anurag @ Gupta")

// const charCount = (str) =>{
//     var obj = {};
//     for(let char of str){
//         char = char.toLowerCase()
//         if(/[a-z0-9]/.test(char)){
//             obj[char] = ++obj[char] || 1
//         }
//     }
//     return obj;
// }
// console.log(charCount("Anurag"));

// function isAlphaNumeric(char) {
//     var code = char.charCodeAt(0);
//     if (!(code > 47 && code < 58) && // numeric (0-9)
//         !(code > 64 && code < 91) && // upper alpha (A-Z)
//         !(code > 96 && code < 123)) { // lower alpha (a-z)
//         return false;
//     }
//     return true;
// };

// function charCount(str) {
//     var obj = {};
//     for (let char of str) {
//         // if (isAlphaNumeric(char)) {
//             char = char.toLowerCase();
//             obj[char] = ++obj[char] || 1;
//         };
//     // };
//     return obj;
// }
// console.log(charCount("Anurag @ Gupta"));

// function cc(str) {
//   let res = {};
//   for (let val of str) {
//     val = val.toLowerCase();
//     res[val] = ++res[val] || 1;
//   }
//   return res;
// }
// console.log(cc("Anurag @ GUPTA"));


// function countCharMap(str) {
//   const map = new Map();
//   for (const ch of str.toLowerCase()) {
//     map.set(ch, (map.get(ch) || 0) + 1);  
//   }
//   return map;
// }
// console.log(countCharMap("AnuragGUPTA"));

// function countCharMap(str) {
//   const count = {};
//   for (const ch of str.toLowerCase()) {
//     count[ch] = (count[ch] || 0) + 1;
//   }
//   return count;
// }
// console.log(countCharMap("AnuragGUPTA"));

// // Case-insensitive, letters only
// function letterCount(str) {
//   const counts = {};
//   for (const ch of str.toLowerCase()) {
//     if (ch >= 'a' && ch <= 'z') counts[ch] = (counts[ch] || 0) + 1;
//   }
//   return counts;
// }

// console.log(letterCount("Anurag @ GUPTA"));
function charCount(str) {
  const map = new Map();
  for (const ch of str.toLowerCase()) {
    map.set(ch, (map.get(ch) || 0) + 1);
  }
  return map;
}

// charCount("Hello"); // Map { 'h' => 1, 'e' => 1, 'l' => 2, 'o' => 1 }

// // First non-repeating character
// function firstUnique(str) {
//   const m = charCount(str);
//   for (const ch of str) if (m.get(ch) === 1) return ch;
//   return null;
// }
// console.log(firstUnique("aabcbdeff"))

// // // Anagram check
// function isAnagram(a, b) {
//   if (a.length !== b.length) return false;
//   const m = charCount(a);
//   for (const ch of b) {
//     if (!m.get(ch)) return false;
//     m.set(ch, m.get(ch) - 1);
//   }
//   return true;
// }
// console.log(isAnagram("listen", "silent")); // true

// // Most frequent character
// function mostFrequent(str) {
//   let best = '', max = 0;
//   for (const [ch, n] of charCount(str)) if (n > max) { max = n; best = ch; }
//   return best;
// }
// console.log(mostFrequent("aabcbdeff")); // 'f'