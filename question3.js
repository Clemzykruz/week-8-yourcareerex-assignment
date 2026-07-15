/** @format */

// Question 3
// Create an array of five fruits.
// Then:
// Add one fruit to the end.
// Add one fruit to the beginning.
// Remove the last fruit.
// Remove the first fruit.
// Print the final array.

const fiveFruits = ["Grapes", "Kiwi", "Apple", "Clementine", "Mango"];
fiveFruits.push("Banana");
fiveFruits.unshift("Strawberry");
fiveFruits.pop();
fiveFruits.splice(0, 1);
console.log(fiveFruits);
