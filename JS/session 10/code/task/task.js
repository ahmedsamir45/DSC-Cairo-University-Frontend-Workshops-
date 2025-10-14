// TASK: Create a simple calculator application
// Follow the instructions below to complete each function

// TODO: Create an addition function that takes two numbers and returns their sum
const add = (a, b) => {
  // Your implementation here
}

// TODO: Create a subtraction function that takes two numbers and returns their difference
const minus = (a, b) => {
  // Your implementation here
}

// TODO: Create a multiplication function that takes two numbers and returns their product
const multiplication = (a, b) => {
  // Your implementation here
}

// TODO: Create a function to check if the second number is zero for division
// If it is zero, show an alert and prompt the user to enter a new non-zero number
// Return the valid second number
const checkB = function(secondNum) {
  // Your implementation here
}

// TODO: Create a division function that takes two numbers and returns their quotient
// Make sure to handle division by zero using the checkB function
const divide = (a, b) => {
  // Your implementation here
}

// TODO: Create a function to display the result to the user
// It should show an alert with the message "Your result is [result]"
const print = (result) => {
  // Your implementation here
}

// TODO: Create a function that asks the user if they want to calculate again
// It should return true if user presses 'y', false otherwise
const askAgain = () => {
  // Your implementation here
}

// MAIN CALCULATOR LOOP
// This loop will keep running until the user chooses to stop
while (true) {
  // Step 1: Get the first number from user
  let firstNum = parseInt(prompt("Enter first number"));
  
  // Step 2: Get the operation from user (+, -, *, /)
  let operation = prompt("Enter the operation (+, -, *, /)");
  
  // Step 3: Get the second number from user
  let secondNum = parseInt(prompt("Enter second number"));
  
  // Step 4: Perform the calculation based on the operation
  if (operation == "+") {
    // Call add function and print result
  }
  else if (operation == "-") {
    // Call minus function and print result
  }
  else if (operation == "*") {
    // Call multiplication function and print result
  }
  else if (operation == "/") {
    // Check for zero and call divide function, then print result
  }
  else {
    alert("Invalid operation!");
  }
  
  // Step 5: Ask if user wants to calculate again
  // If not, break out of the loop
}