// Simple debugging

console.log(x);
var x = 10;
// y = 0;
function add(a, b) {
  console.log(`Adding ${a} + ${b}`);
  const result = a + b;
  console.log(`Result: ${result}`);
  return result;
}

// Test the function
const sum = add(5, 3);
console.log(`Final sum: ${sum}`);
