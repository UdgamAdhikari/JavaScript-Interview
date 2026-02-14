// if([]){
//     console.log("Jithin is absent")

// }
// else{
// console.log("Jithin is present")
// }

//because [] is a truthy value so it runs 1st condition

// if([""]==true){
//     console.log("Jitin is absent")
// }
// else{
//     console.log("Jitin is present")
// }

//[]=""=0 so its false and it is never equal to true it is not true so second condition runs

// let obj={
//     a:{
//         b:false
//     }
// }

// console.log(obj.a?.b.?.c?.d ??"jitin")

// // ?? only pass the right value if the left hand side value are undefined,null
// 0, "", or false are valid values


//difference between session storage and local storage ?

//methods used in string 
// const str="udgam"
// const result =str
// console.log(result)

//false 0 null undefined " " NaN


//difference between export default and export

//export default is only one in a file and export can be multiple in a file 

// difference between async and defer

// let str="Udgam adhikari"
// let str1=str.replace(/\s/g,"");
// // console.log(str1.charAt(1));


// for(i=0;i<=str1.length;i++){
//     for(j=i+1;j<=str1.length;j++){
//         if(str1[i]===str1[j]){
//             console.log(str1[i])
//         }
//     }
// }


// function abc(a=10,b=20){
//     return a+b;
// }

// console.log(abc(100,500))
// console.log(abc(700))
// console.log(abc());

//map donot change the original array it just creates a new array by applying function to each element of the original array

// const arr=[1,2,3,4,5,6]

// const result=arr.map((item)=>item="3")
// console.log(result)

// = is the assignment operator — it gives a value to a variable.

// let a;
// a = 5; // assigns 5 to a

//Filter creates a new array with only element that pass a test 
// const arr=[1,2,3,4,5,6]

// const result=arr.filter((item)=>item===10)
// console.log(result)


