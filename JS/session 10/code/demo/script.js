// let d = 5;

// // let y = ++d;
// d=d+1
// let y =d
// // let y = d
// // d=d+1

// console.log(y);
// console.log(d);

// let gender = "malesfs"
// let result = (gender==="male")?  true :"female"
// console.log(result)

// let result = parseFloat(prompt("What is your numper?"));

// // let newresult = parseInt(result)
// console.log(result)
// console.log(typeof result)


// // if (result) {
// //   console.log("User clicked OK");
// // } else {
// //   console.log("User clicked Cancel");
// // }

// let day = 3;

// switch (day) {
//   case 1:
//     console.log("Monday");
//     break;
//   case 2:
//     console.log("Tuesday");
//     break;
//   case 3:
//     console.log("Wednesday");
//     break;
//   case 4:
//     console.log("Thursday");
//     break;
//   case 5:
//     console.log("Friday");
//     break;
//   default:
//     console.log("Weekend");
// }

// let id= parseInt(prompt("enter your id"))

// switch (id){
//     case 12:
//     alert("ahmed")
//     break;
//     case 13:
//    alert("mohmed")
//     break;
//     case 14:
//     alert("eslam")
//     break;
//     case 15:
//     alert("omar")
//     break;
//     case 16:
//     alert("nour")
//     break;
//     case 17:
//     alert("saged")
//     break;
//     default:
//         alert("enter correct id")
// }

// let i=6;
// while(i<5){
//         console.log("hello")
//         i++;
//     }




     //    console.log("hello user no " + (i+1))


//     let copany = "el badr"
//     for(let id=0; id<5; id++ ){
//      if(id==2){
//           break;
//      }
//      console.log(`hello user no ${id+1} of ${copany}`)
//     }


// let i=0;
// do{
//      console.log("hello")
//      i++;
// }while(i<5)
const add =  (a,b) => a+b

const minus =  (a,b) => a-b

const multiplication =  (a,b) => a*b

function checkB(mohmed){
     if(mohmed==0){
          alert("you entered the zero")
          mohmed=parseInt(prompt("enter the second number for division"))
     }
     return mohmed
}

const divide =  function(a,b){
     
     let secondNum = checkB(b)
     return a/secondNum
}

// console.log(add(1,2))
// console.log(minus(1,2))
// console.log(multiplication(1,2))
// console.log(divide(1,2))
alert(divide(1,0))


let bool = false;
while(bool == false){
let x = parseInt(prompt("Enter first number"));
let y = parseInt(prompt("Enter second number"));
let z = prompt("Enter The Operation");
if(z == "+"){
    alert(x + y)
}
 else if(z == "-"){
    alert(x - y)
}
else if(z == "*"){
    alert(x * y)
}
else if(z == "/"){
    if(y == 0){
       y = prompt("Enter another number")
    }
    alert(x / y)
}
let l =prompt("Do you want to operate again?")
if(l.toLowerCase() == "yes"){
    bool = false;
}
else{bool = true}
}