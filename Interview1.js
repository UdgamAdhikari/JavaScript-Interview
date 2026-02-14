// function abc(a,b){
//     if(b>a){
//         console.log("b is greater");
//     }
//     else{
//         console.log("a is greater");
//     }
//     return a+b;
// }

// console.log(abc(10,20));    
// console.log(abc(30,15));


// function xyz(a, c, ...b) {
//   return [...a, ...b, c];
// }

// console.log(xyz([1, 2], 4, 3)); 


// const name="Udgam Adhikari";

// console.log(name());



// function abc(){
//     return 100+200;
// }

// var abc;
// console.log(abc);

//here it return function name i.e. abc and var abc is ignored becasue it has nothing to do
// if i want 300 than i should have done abc()


// console.log(tyoeof ,class) it is function 

//What is optional Chaining?

//Optional chaining is a shortcut in JavaScript to safely access nested properties of an object without causing an error if some part doesn’t exist.

// console.log(typeof typeof 10)// it is a string 

// const user = {
//   name: "Udgam",
//   address: {
//     city: "Kathmandu"
//   }
// };

// console.log(user.address.city);      // "Kathmandu"
// console.log(user.contact?.phone);    // undefined (no error!)

// The ?. checks if the thing before it exists.

// If it doesn’t exist, it returns undefined instead of throwing an error.
// const abc=[..."hari","shyam"]
// console.log(abc);
// // "hari" is a string.

//The spread operator ... takes each character of the string and makes it separate elements.

//[..."hari"] becomes an array of characters:


// console.log(parseInt("a100"));                            //NaN
// console.log(parseInt("100a"));                        //100
// console.log(parseInt("Aa"))                           //NaN

// console.log([100,200,300].map(element=>{
//     if(element>90) return;
//     return element*10;
// }))







// [ undefined, undefined, undefined ] because at 1st condition it will return nothing 

//Event Bubbling

// When you click a child element, the click also happens on its parent elements automatically, going up the chain.
{/* <div id="parent">
  <button id="child">Click me</button>
</div>

<script>
document.getElementById("child").addEventListener("click", () => {
  console.log("Button clicked");
});

document.getElementById("parent").addEventListener("click", () => {
  console.log("Parent clicked");
});
</script> */}

// Button clicked
// Parent clicked
// The button’s click bubbles up to the parent.

// event.stopPropagation(); // stops the event from going up
// Click starts at child → moves up to parent → grandparent → …


//Event Capturing
// Event Capturing in 1 line:

// The event starts from the outermost parent and goes down to the child.

// Think of it as the opposite of bubbling.

// Example:
// <div id="parent">
//   <button id="child">Click me</button>
// </div>

// <script>
// document.getElementById("parent").addEventListener(
//   "click",
//   () => { console.log("Parent clicked"); },
//   true // <-- "true" makes it capturing
// );

// document.getElementById("child").addEventListener("click", () => {
//   console.log("Button clicked");
// });
// </script>


// Click the button → Output:

// Parent clicked
// Button clicked


// The parent sees the event first, then the child.

// true in addEventListener means use capturing.

// ✅ Simple rule:

// Capturing = outer → inner

// Bubbling = inner → outer

// By default, JavaScript uses bubbling.

//ES6 = New variables + Functions + Strings + Objects + Async + Classes + Modules


// 1️⃣ forEach

// Used to loop through an array.

// Does NOT return anything (returns undefined).

// Just performs an action for each element.

// const arr = [1, 2, 3];

// arr.forEach((num) => {
//   console.log(num * 2); // 2, 4, 6
// });

// const result = arr.forEach((num) => num * 2);
// console.log(result); // undefined


// ✅ Use forEach when you just want to do something, not create a new array.

// 2️⃣ map

// Also loops through an array.

// Returns a new array with the result of your function.

// const arr = [1, 2, 3];

// const result = arr.map((num) => num * 2);
// console.log(result); // [2, 4, 6]


// ✅ Use map when you want to transform the array and get a new array.

// Key Difference in One Line:
// Feature	forEach	map
// Returns	undefined	New array
// Purpose	Do something	Transform array

// 💡 Tip:

// forEach → side effects (like logging, updating DOM)

// map → data transformation


// 1️⃣ slice()

// Does NOT change the original array (immutable).

// Returns a new array containing selected elements.

// Syntax: array.slice(start, end) → end is not included.

// const arr = [1, 2, 3, 4, 5];

// const newArr = arr.slice(1, 4);
// console.log(newArr); // [2, 3, 4]
// console.log(arr);    // [1, 2, 3, 4, 5]  ← original array unchanged


// ✅ Use slice when you want a copy of part of an array.

// 2️⃣ splice()

// Changes the original array (mutable).

// Can add, remove, or replace elements.

// Syntax: array.splice(start, deleteCount, item1, item2, …)

// const arr = [1, 2, 3, 4, 5];

// // remove 2 elements from index 1
// arr.splice(1, 2);
// console.log(arr); // [1, 4, 5]

// // add elements at index 1
// arr.splice(1, 0, 6, 7);
// console.log(arr); // [1, 6, 7, 4, 5]


// ✅ Use splice when you want to modify the original array.