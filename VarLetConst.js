//types of the scope like block scope global scope function scope and so on

// {
//    var a=5; 
// }

// console.log(a) //it is access inside a block 


//Shadowing ,Variable Shadowing


function test(){
    let a="Hello";

    if(true){
        let a="Hi";
        console.log(a)
    }
    console.log(a)
}

test()

//What happens is that a overlaps the if block but only is accessable inside of it 


//Illegal Shadowing

// function test(){
//     var a="Hello";
//     let b="Bye"

//     if(true){
//         let a="Hi";
//         var b="Goodbye"
//         console.log(a)
//         console.log(b)
//     }
//     console.log(a)
// }

// test()


//How do we declare them

// var a;
// var a;

//can be redeclare


// let a;
// let a;
//we cannot do this same in cost 


//declare without initialization


// var a; //completely fine
// let a;// completely fine
// const a;// not fine we must assign a value to const


//Re-initialization

// const a=5;
// a=6; //we cannot do this 


// let a=5;
// a=6
// console.log(a)


// var  b=6;
// b=7;
// console.log(7)

//we can re initialize in let and var case


let val1=10
let val2=5
function addnum(num1,num2){
    let total=num1+num2
    return total
}

let result1=addnum(val1,val2);
let result2=addnum(10,2)