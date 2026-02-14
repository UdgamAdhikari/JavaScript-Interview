// console.log("8">12)

// 🔹 Anonymous Function

// An anonymous function is a function without a name.

// Example:

// function () {
//   console.log("Hello");
// }


// ➡️ This alone is useless unless we store or use it.

// 🔹 Can we assign a function to a variable?

// Yes ✅ — functions are values in JavaScript.

// Example:

// const sayHi = function () {
//   console.log("Hi");
// };

// sayHi(); // Hi


// Here:

// The function has no name → anonymous

// It is assigned to a variable

// 🔹 One more example (with arrow function)
// const add = (a, b) => a + b;
// console.log(add(2, 3)); // 5


// 📌 In short:

// Anonymous function = function without name

// Yes, you can assign a function to a variable

// This is called a function expression


// This whole thing is called a function expression


// Sure 👍 very simple way:

// 👉 Spread (...) = open things
// const arr = [1, 2, 3];
// console.log(...arr); // 1 2 3


// ➡️ It opens the array.

// 👉 Rest (...) = collect things
// function test(...args) {
//   console.log(args);
// }
// test(1, 2, 3); // [1, 2, 3]


// ➡️ It collects values into an array.

// 🧠 Remember in one line:

// Spread → open

// Rest → collect

// Same ..., different use 👍


// function hello(...abc){
//     console.log(abc)
// }

// hello(8,9,10)


// Here is REST vs SPREAD in ONE example (very clear):

// function sum(...nums) {   // REST
//   return nums[0] + nums[1] + nums[2]
// }

// const numbers = [10, 20, 30]

// console.log(sum(...numbers)) // SPREAD

// What’s happening?

// ...nums (REST) → collects values → [10, 20, 30]

// ...numbers (SPREAD) → breaks array → 10, 20, 30

// Think like this 🧠

// REST → 📦 pack values into an array

// SPREAD → 🎯 unpack array into values

// Same ..., meaning depends on where it is used.



// Temporal Dead Zone (TDZ) — simple and clear 👇

// ✅ What is TDZ?

// Temporal Dead Zone is the time between entering a scope and declaring a variable where you cannot use it.

// It applies to let and const.

// ❌ Example (Error)
// console.log(a)   // ❌ ReferenceError
// let a = 10


// Why?

// JS knows a exists

// but it is not initialized yet

// so accessing it is not allowed

// 👉 This blocked time is called TDZ

// ✅ Correct way
// let a = 10
// console.log(a) // ✅ 10

// ❌ With const
// console.log(b) // ❌ ReferenceError
// const b = 5


// Same reason → TDZ

// ⚠️ Why var doesn’t have TDZ
// console.log(c) // undefined
// var c = 20


// var is hoisted and initialized with undefined

// so no TDZ

// 🧠 One-line memory trick

// let / const → hoisted but not initialized → TDZ

// var → hoisted + initialized → no TDZ


// const str="Udgam Adhikari"

// const str1=str.replace(/\s/g," ");
// const result=str1.split("").reverse().join("")

// console.log(result)



// if([]){
//     console.log("Saad")
// }
// else{
//     console.log("No one is present")
// }

let a=100
let z=a++;
console.log(a+z)

let abc="Udgam"
abc[2]="r"
console.log(abc)