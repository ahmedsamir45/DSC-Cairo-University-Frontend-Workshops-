// const add =  (a,b) => a+b

// const minus =  (a,b) => a-b

// const multiplication =  (a,b) => a*b

// const checkB = function (secondNum){
//         if(secondNum==0){
//             alert("secondNumou entered the operationero")
//             secondNum=parseInt(prompt("enter the second number for division"))
//         }
//         return secondNum
// }

// const divide =  (a,b) =>  a/b


// const print = (result) => alert(`your result is ${result}`)


const askAgain = () =>{
    let again =prompt("Do  want to calculte again? press y").toLowerCase()
        if(again != "y"){
            return false
        }
        return true
}
while(true){
    let firstNum = parseInt(prompt("Enter first number"));
    let operation = prompt("Enter The operation");
    let secondNum = parseInt(prompt("Enter second number"));
    if(operation == "+"){
        print(add(firstNum,secondNum))
    }
    else if(operation == "-"){
        print(minus(firstNum,secondNum))
    }
    else if(operation == "*"){
        print(multiplication(firstNum,secondNum))
    }
    else if(operation == "/"){
        secondNum = checkB(secondNum)
        print(divide(firstNum,secondNum))
    }
    askAgain()

}