function Outer(){
    let username="Udgam";

    function Inner(){
        console.log(username)
    }

    function InnerTwo(){
        console.log(username)
    }
    Inner()
    InnerTwo()
}
Outer()

//Summary is that the child can have the access of the parents
//but parents cannot have access of child and also 
//brother and sister also donot have access of each other.