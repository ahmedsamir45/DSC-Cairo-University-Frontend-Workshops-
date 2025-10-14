
// console.log("the lenght is " + bigPara.length)
// console.log(bigPara.split(" "))

// for(let i=0;i<bigPara.split(" ").length;i++){
    //     console.log(` ${i} ===> ${bigPara.split(" ")[i]}`)
    // }
    
    // for(let ele of bigPara.split(" ")){
        //     console.log(ele)
        // }
        
        // if(bigPara.includes("JavaScriptsfs")){
            //     console.log("found")
            // }
            
// let bigPara = "JavaScript is one of the most popular programming languages in the world. It is mainly used for building interactive and dynamic websites, but today it goes far beyond that. With the help of frameworks like React, Angular, and Vue, developers can create powerful front-end applications. On the serv"
// let testStr = String("     string test      ")
// let stringTwo = new String("test two")[0]

// console.log(typeof bigPara)
// console.log(typeof testStr)
// console.log(typeof stringTwo)
// console.log( bigPara)
// console.log( testStr.trimEnd())
// console.log(stringTwo)
// console.log(bigPara.slice(0,3))
// console.log(bigPara.toUpperCase())
// console.log(bigPara.replaceAll(" ","_"))

// let words = [
//   "apple", "banana", "mango", "orange", "grape", "watermelon",
//   "pineapple", "strawberry", "blueberry", "peach", "pear", "plum",
//   "kiwi", "papaya", "lemon", "lime", "cherry", "apricot",
//   "coconut", "pomegranate", "fig", "date", "melon", "guava",
//   "dragonfruit", "passionfruit", "blackberry", "raspberry", "lychee", "tangerine",
//   "avocado", "cantaloupe", "jackfruit", "persimmon", "cranberry", "starfruit",
//   "grapefruit", "olive", "nectarine", "currant", "mulberry", "mandarin",
//   "breadfruit", "longan", "sapodilla", "soursop", "durian", "gooseberry"
// ];

// console.log(words.map( ele => "**"+ele+"**"))
// console.log(words.forEach( ele => console.log(ele)))
// console.log(words.reverse())

// console.log(words);
// let arr = []

// allData = (arr) => arr.join(" ")

// while(true){
//     let input = prompt("enter value")
//     if (input=="no"){
//         alert(allData(arr))
//         break
//     }
//     arr.unshift(input)
// }

// let numbers = [11,13,5,6,3]
// console.log(numbers.sort((a,b) => a-b))

let employee = {
    firstName:"Ahmed",
    secondName:"Samir",
    "salary test":3000,
    age:22,
    // represent: function(){
    //     console.log(this.firstName)
    //     console.log(this.secondName)
    //     console.log(this["salary test"])
    //     console.log(this.age)
    //     return true
    // }
}


// console.log(employee["salary test"])

// employee.firstName = "mohamed"
// delete employee.secondName
// console.log(employee)
// // employee.represent()

// for(let key, let value in Object.entries(employee)){
//     console.log(`${key} ===> ${employee[key]}`)
// }

// console.log(Object.entries(employee))
// console.log(Object.keys(employee))
// console.log(Object.values(employee))

// let user = {};

// Object.defineProperties(user, {
//   id: {
//     value: 101,
//     writable: false,   // cannot change
//     enumerable: true,  // shows in loops
//     configurable: false // cannot delete
//   },
//   name: {
//     value: "Ahmed",
//     writable: true,    // can change
//     enumerable: true,
//     configurable: true
//   },
//   age: {
//     value: 25,
//     writable: true,
//     enumerable: false, // hidden from loops
//     configurable: true
//   }
// });

// // for(let key in user){
// //     console.log(key)
// // }
// delete user.age
// // user.id ="test"
// delete user.id
// console.log(user)

// let user = {
//   firstName: "Ahmed",
//   lastName: "Samir",
//   get fullName() {
//     return this.firstName + " " + this.lastName;
//   },
//   set fullName(name) {
//     [this.firstName, this.lastName] = name.split(" "); //["mohamed","salah"]
//   }
// };


// console.log(user.fullName)

// user.fullName = "mohamed salah"
// console.log(user.fullName)

// function User(name="unknown", age=0) {
//   this.name = name;
//   this.age = age;
//   this.greet = function() {
//     console.log(`Hello, my name is ${this.name} and ${this.age}`);
//   };
// }
// let user1 = new User("Ahmed", 25);
// let user2 = new User("Sara", 22);
// let user3 =  new User();
// user3.greet(); // Hello, my name is Ahmed


function divide(a, b) {
  if (b === 0) {
    throw new Error("Cannot divide by zero ");
  }
  return a / b;
}


try {
    let result = divide(10, 0);   // first attempt
    console.log(result);
} 


catch (mohamed) {
  console.log("Error handled :", mohamed.message);
  let newB = 2;
  let result = divide(10, 0);   
  console.log("Retry result:", result);
} 


finally {
  console.log("This always runs (cleanup).");
}

// // throw "this is the second error"
// throw new Error("this is the second error")