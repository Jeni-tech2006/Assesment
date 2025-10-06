// a1 total array

const inputa1 = [1, 2, 3, 4, 5];
let totala1 = 0;
for (let i = 0; i < inputa1.length; i++) {
  totala1 += inputa1[i];
}
console.log("a1 Total:", totala1);

// a2 total object
// Hardcoded array of integers
const array = [2, 5, 8, 10, 7, 3];

// Initialize counters
let evenCount = 0;
let oddCount = 0;

// Loop through the array
for (let i = 0; i < array.length; i++) {
    if (array[i] % 2 === 0) {
        evenCount++;
    } else {
        oddCount++;
    }
}

// Display the result
console.log("Even numbers:", evenCount);
console.log("Odd numbers:", oddCount);

// a3 total array of objects
function capitalizeWords(str) {
  return str
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

// Example
let input = "hello student from fullstack";
let output = capitalizeWords(input);
console.log(output);  // Output: Hello Student from FullSTack