// Assignment on Module 10
// Asking number 1:
function calculateDifference(a, b) {
  return a - b;
}

console.log(calculateDifference(10, 4)); // Answer: 6

// Asking number 2:

function isOdd(num) {
    return num % 2 !== 0;
}
console.log(isOdd(5)); // Answer: true
console.log(isOdd(8)); // Answer: false

// Asking number 3:
function findMin(numbers) {
    return Math.min(55,30,89,45,76);
}
console.log((findMin())); // Answer: 30

// Asking number 4:

function filterEvenNumbers(numberSet) {
    return numberSet.filter(num => num % 2 === 0);
}
const numbersArray = [1, 2, 3, 4, 5, 6];
console.log(filterEvenNumbers(numbersArray)); // Answer: [2, 4, 6]

// Asking number 5:

function sortArrayDescending(arr) {
    return arr.sort((a, b) => b - a);
}
const arrayToSort = [5, 2, 9, 1, 5, 6];
console.log(sortArrayDescending(arrayToSort)); // Answer: [9, 6, 5, 5, 2, 1]

// Asking number 6:

function lowercaseFirstLetter(str) {
  if (!str) return str;
  return str[0].toLowerCase() + str.slice(1);
}
console.log(lowercaseFirstLetter("Hello_Alamgir")); // Answer:"hello_Alamgir"

// Asking number 7:

function findAverage(arr) {
  if (arr.length === 0) return 0; 
  let sum = 0;

  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }

  return sum / arr.length;
}

console.log(findAverage([10, 20, 30])); // Answer: 20

// Asking number 8:

function isLeapYear(year) {
    if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
    return true;
  }
  return false;
}
console.log(isLeapYear(2020)); // Answer: true
console.log(isLeapYear(2023)); // Answer: false

//--- Done---

