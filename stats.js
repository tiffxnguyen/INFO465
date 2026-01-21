const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let numbers = [];

// Function to ask the user for input
function askForNumber() {
  rl.question("Enter an integer (or 'q' to quit): ", (input) => {
    // If user wants to quit
    if (input.toLowerCase() === 'q') {
      if (numbers.length === 0) {
        console.log("No numbers were entered.");
      } else {
        calculateAndDisplayResults();
      }
      rl.close();
      return;
    }

    let num = parseInt(input);

    // Error handling: check if input is not a valid number
    if (isNaN(num)) {
      console.log("Error: Please enter a valid integer.");
    } else {
      numbers.push(num);
      console.log(`Added ${num} to the list.`);
    }

    askForNumber();
  });
}

function calculateAndDisplayResults() {
  // Calculate mean
  let sum = 0;
  for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
  }
  let mean = sum / numbers.length;

  // Calculate median
  let sortedNumbers = [...numbers].sort((a, b) => a - b);
  let middle = Math.floor(sortedNumbers.length / 2);
  let median;

  if (sortedNumbers.length % 2 === 0) {
    // Even number of elements
    median = (sortedNumbers[middle - 1] + sortedNumbers[middle]) / 2;
  } else {
    // Odd number of elements
    median = sortedNumbers[middle];
  }

  // Display results
  console.log("\nResults:");
  console.log("Numbers entered:", numbers);
  console.log("Mean (Average):", mean);
  console.log("Median:", median);
}

// Start the program
console.log("Mean and Median Calculator");
askForNumber();
