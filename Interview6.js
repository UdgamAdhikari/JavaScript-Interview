// let arr=[1,2,3,4,5,6,7,8,9,10]
// const result=arr.map((item)=>item>5)
// console.log(result)


// var x=100;
// {
//     var x=1000;
// }


// let  y=x
//  {

//     let y=-200
//  }
//  console.log(y)


// console.log({a:100=={a:1000}})

// const arr=[1,2,3,4,5,3,5];


// for (let i=0;i<=arr.length;i++ ){
//     for (j=i+1;j<=arr.length;j++){
//         if(arr[i]===arr[j]){
//             console.log(arr[i])

//         }
//     }
// }

//function curring?


let obj={
    name:"udgam"
}

const obj2={...obj};
obj2.name="Nisha"
console.log(obj)
console.log(obj2)

// Why both show "Nisha"?

// Because obj and obj2 point to the SAME object in memory.

// obj → 📦 memory address (say: 0x123)

// obj2 = obj → points to the same address

// Changing obj2.name changes the object itself

// So obj.name also changes

// ❌ Not because objects take the latest value
// ✅ Because both variables share the same reference

// Simple example 🧠

// Think of a house 🏠:

// obj = house address

// obj2 = same house address

// You repaint the house → everyone sees the new color



// 🟡 Shallow Copy

// A shallow copy copies only the first level.
// If the object has nested objects, they are still shared (same reference).

// Example
// const obj = {
//   name: "Udgam",
//   address: { city: "Kathmandu" }
// };

// const copy = { ...obj }; // shallow copy

// copy.address.city = "Pokhara";

// console.log(obj.address.city);  // Pokhara ❌ (changed)
// console.log(copy.address.city); // Pokhara

// Why?

// name → copied by value

// address → copied by reference

// 🟢 Deep Copy

// A deep copy copies everything, including nested objects.
// No shared references.

// Example
// const obj = {
//   name: "Udgam",
//   address: { city: "Kathmandu" }
// };

// const copy = structuredClone(obj); // deep copy

// copy.address.city = "Pokhara";

// console.log(obj.address.city);  // Kathmandu ✅
// console.log(copy.address.city); // Pokhara

// 🔒 What is a Closure? (simple words)

// A closure is when a function remembers variables from its outer function even after the outer function has finished.

// function outer() {
//   let count = 0;

//   return function inner() {
//     count++;
//     console.log(count);
//   };
// }

// const counter = outer();

// counter(); // 1
// counter(); // 2
// counter(); // 3
