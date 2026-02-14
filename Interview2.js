//What is Tempelates Literals?
//Template literals allow us to use variables and multi-line strings easily using backticks.
// let name="Udgam"
//  let result=`My name is ${name} `;
//  console.log(result)


//What are impure functions?

// An impure function is a function that:

// Changes something outside the function OR

// Gives different output for the same input
// let count = 0;

// function add() {
//   count++;
//   return count;
// }

// console.log(add()); // 1
// console.log(add()); // 2


// console.log(add())


// ✅ Pure Function Definition (simple)

// A pure function:

// Always returns the same output for the same input

// Does not change anything outside the function (no side effects)


// function add(a,b){
//     return a+b
// }

// console.log(add(5,4))


// const arr=["A","B","C","A","A","B"]

// console.log(arr.indexOf("B",-3));

//"B" is the arr element and , startIndex here it is 1

//Priting Array in asscending order


// const arr=[1,100,2,150]
// const result=arr.sort((a,b)=>b-a)
// console.log(result)

// 2️⃣ What (a, b) => b - a means

// sort calls this function for every pair of numbers

// Logic:

// If b - a > 0 → b comes before a

// If b - a < 0 → a comes before b

// If b - a = 0 → order stays same

// So (b - a) → sorts in descending order (big → small)

//Sort for string

// const arr=["U","N","S","A"]
// const result=arr.sort();
// console.log(result)

// const arr=[
//     [1,2],
//     [3,4],
//     [5,6],
//     [7,8],
// ]
// console.log(arr.length)


// const arr1=[,,,]
// console.log(arr1.length)

// const arr=[{
//     name:"Udgam",
//     roll:"1"
// },

// {
//     name:"Nisha",
//     roll:"2"
// },


// {
//     name:"Subedi",
//     roll:"3"
// }
// ]

// const filterArray=arr.filter((item,i)=>(
//     item.roll==="3"
// ))

// console.log(filterArray)


// console.log([]==[])
// console.log([]===[])


//Which is Better async await or Promise?


// let abc=2
// let a=!--abc
// let b=!--abc
// console.log(a,b)

// let abc=2
// let a=!abc-- //2 is truthy value
// let b=!abc--
// console.log(a,b)

// Operator	abc start	value used	abc after	! value
// !--abc	2	1	1	false
// !--abc	1	0	0	true
// !abc--	2	2	1	false
// !abc--	1	1	0	false


// function sum(){
//     console.log("Hello")
//     return 2+2

// }


// function square(){
//     console.log("Hi")
//     return 4*4

// }

// let a=(sum(),square())
// console.log(a)


// Comma operator ( , )

// It evaluates multiple expressions from left to right

// Returns only the last value

// In your example:

// let a = (sum(), square())


// sum() → runs, value ignored

// square() → runs, value assigned to a

// 2️⃣ Function execution order

// Functions are executed in order in the comma operator

// sum() runs first, then square()

// This is why Hello prints before Hi

// 3️⃣ Return value vs console.log

// console.log() just prints

// return gives value back to the caller

// In (sum(), square()), only the last return value is used


// 1️⃣ return

// Gives a value back to the caller

// Stops the function execution immediately

// Doesn’t print anything on its own

// Example:

// function sum(a, b) {
//   return a + b;
// }

// let result = sum(2, 3); // result = 5
// console.log(result);    // prints 5


// ✅ Key points:

// return → value leaves the function

// You can use it later, e.g., assign to a variable or pass to another function

// 2️⃣ console.log

// Prints a value to the console

// Does not return anything from the function (actually returns undefined)

// Example:

// function sum(a, b) {
//   console.log(a + b);
// }

// let result = sum(2, 3); // prints 5
// console.log(result);    // prints undefined


// ✅ Key points:

// console.log → just for showing info

// It cannot pass value back

// 3️⃣ Quick Table
// Feature	return	console.log
// Purpose	Gives value back	Prints to console
// Stops function	Yes	No
// Can be used later	Yes (assign to variable)	No
// Default value if nothing	undefined	undefined


//Difference between setTimeout and SetInterval ,ClearInterval

//Find function