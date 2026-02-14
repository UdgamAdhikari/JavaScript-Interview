// console.log([]==![]);

function fn(){
    return
     {name:"Udgam"}

}

console.log(fn())


const arr = [10, 12, 18, 6, 4];

function findIndexes() {
    for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            if (arr[i] + arr[j] === 30) {
                console.log(`Indexes: ${i}, ${j}`);
                console.log(`Values: ${arr[i]}, ${arr[j]}`);
            }
        }
    }
}

findIndexes();



function sum (){
    let value=1
    return value++
    
}
console.log(sum())

//call apply and blind method in JS
//callback functions


// let abc="udgam"
// abc="r"
// console.log(a)


let a=100
let z=++a
console.log(a+z);

let str="Udgam Adhikari"
let str1=str.split("").reverse().join("")
console.log(str1)

let arr1=[1,10,18,14,6]
function abc(b,...a){
    console.log(a)
    console.log(b)
}

abc(8,9,10,11,12)

const arr3=["a",1,"b",2,"c",3]
for(i=0;i<=arr3.length;i++){
    const regex = /^[A-Za-z]+$/;

    for(j=0;i<=arr3.length;j++){
        if(regex===j){
            console.log(regex.test(j))
        }
        else{
            console.log(regex.test(i))
        }

    }
}
