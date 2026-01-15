function test37 (x) {
    if (x % 3 == 0 || x % 7 == 0) {
        return true;
    }
    else {
        return false;
    }
}

console.log(test37(3));   // Output: true
console.log(test37(14));
console.log(test37(10));  // Output: false
console.log(test37(21));  // Output: true