/** @format */

// Question 8
// Create a variable called score.
// Write an if...else statement that prints:
// Excellent if the score is 70 or above.
// Pass if the score is between 50 and 69.
// Fail if the score is below 50.

const score = 76;

if (score >= 70) {
  console.log("Excellent");
}
else if (score >= 50) {
    console.log("Pass");
}
else if (score < 50) {
    console.log("Fail");
}
