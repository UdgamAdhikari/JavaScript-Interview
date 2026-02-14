//Comparision between == and ===
// if(2=="2"){
//     console.log("It is true")
// }
// else{
//     console.log("It is false")
// }

// if(2==="2"){
//     console.log("it is true")
// }
// else{
//     console.log("It is false")
// }


// console.log([]==[]);
// console.log([]===[]);

// Arrays are objects, and object comparison checks reference, not values — so two different arrays are never equal.

//Difference between every and some method in JS.

// every()

// 👉 All must be true

// [2,4,6].every(n => n > 1) // true

// some()

// 👉 At least one must be true

// [1,2,3].some(n => n > 2) // true

// Easy memory trick 🧠

// every = everyone

// some = someone

// That’s it 😊


//Promises .then and .finally

//.then runs if the condition given there is true finally will run every time.

//Difference between arrow functions and normal functions.

// Very simple 👇

// Normal function
// function add(a, b) {
//   return a + b;
// }


// Has its own this

// Can be used before it’s written (hoisting)

// Arrow function
// const add = (a, b) => a + b;


// No own this (uses parent this)

// Shorter syntax

// ❌ Cannot be used before it’s written

// One-line difference (interview) 🧠

// Normal function has its own this, arrow function does not.

// That’s all you need 👍


// this refers to the object that calls the function.


// var  a=50;

// function add1(){
//     var a=5000;
// }

// let b=a
// function add(){
//     let b=500000;
// }

// console.log(b)



// const arr=[1,4,5];
// const result=arr.push(8)
// console.log(arr)

// push() → returns length

// Array itself is modified


// const abc=[1,4,5]
// abc.splice(1,1);
// console.log(abc)


//Replace the element 4 with 6??

//console.log(2-"2")

//console.log(typeof (2+"2"))

//console.log( typeof ("2"-"2")) //type is number

//console.log("Abhi"-"2") //"Abhi" cannot be converted to a number, so subtraction gives NaN.


// const abc = [2,2,1,5,6,8,10,1,7,8];

// for(let i=0;i<=abc.length;i++){
//     for(let j=i+1;j<=abc.length;j++){
//       if(  abc[i]===abc[j])
// {
// console.log(abc[i])

// }        

//     }
// }


// const arr=[1,300,250]
// const result=arr.sort((a,b)=>a-b)
// console.log(result)


// const arr1=["udgam","nisha"]
// const result1=arr1.sort()
// console.log(result1)