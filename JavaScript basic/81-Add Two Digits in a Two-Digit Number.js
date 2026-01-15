function addTwoDigits(num) {
    return num % 10 + Math.floor(num / 10);
}

console.log(addTwoDigits(29));  // Output: 11
console.log(addTwoDigits(48));