// profile.js - prints a short profile card and variable types
const firstName = "vakhtang";
const cityName = "Tbilisi";
let age = 40;
let sessionsDone = 1;
const isStudent = true;

// Update a let variable later in the code
sessionsDone += 1;

console.log(`=== Profile Card ===`);
console.log(`Name: ${firstName}`);
console.log(`City: ${cityName}`);
console.log(`Age: ${age}`);
console.log(`Student: ${isStudent}`);
console.log(`Completed sessions: ${sessionsDone}`);

console.log(`--- Types ---`);
console.log(`firstName: ${typeof firstName}`);
console.log(`age: ${typeof age}`);
console.log(`isStudent: ${typeof isStudent}`);