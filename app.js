// Simple app used to test the CI pipeline
function add(a, b) {
  return a + b;
}

const result = add(2, 3);
console.log("2 + 3 =", result);

// If the answer is wrong, exit with an error so the pipeline fails
if (result !== 5) {
  console.error("Test failed");
  process.exit(1);
}

console.log("Test passed");
console.log("Made by Azhan Khan");
// Change made on the test branch
