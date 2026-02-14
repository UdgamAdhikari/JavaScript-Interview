//Map basically apply the function to the element present in the array and give us the next array


const arr1=[1,2,3,4,5]
const result=arr1.map((item)=>{
    return item*2
})

// console.log(result)
// console.log(arr1)


//Filter basically only applies to the element in the array who satisfies the function 

const arr2=[1,2,3,4,5]
const result2=arr2.filter((item)=>{
    return item>1
})

// console.log(result2)


//Reduce :- Take all element from array and reduce them to a single value
const arr3=[1,2,3,4,5,6]
const result3=arr3.reduce((acc,curr)=>{
    return acc+curr
},0)

// console.log(result3)

//Difference between map and foreach


let students=[
    {name:"Udgam",rollNo:31,marks:80},
    {name:"Nisha",rollNo:15,marks:69},
    {name:"Adhikari",rollNo:16,marks:35},
    {name:"Subedi",rollNo:7,marks:55},
    
]

// let names=[];
// for (let i = 0; i< students.length; i++) {
// names.push(students[i].name.toLocaleUpperCase())
    
    
// }
// console.log(names)



// const names=students.map(std=>std.name.toLocaleUpperCase())
// console.log(names)

// const result4=students.filter(item=>item.marks>60 && item.rollNo>15)
// console.log(result4)

// const reduceFunction=students.reduce((acc,num)=>{
//     return acc+num.marks
// },0)
// console.log(reduceFunction)


// const filteringOut=students.filter((item)=>item.marks>60).map((item)=>item.name)
// console.log(filteringOut)


const AgainFilter=students.filter((item)=>item.marks>60).map((item)=>item.marks+20).filter((item)=>item<60)
console.log(AgainFilter)