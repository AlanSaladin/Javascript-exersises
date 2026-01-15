function isInRange (x, y, z) {
    return (y >= x && y <= z);
}

console.log(is_inrange(1,2,3));   // Output: true (2 is in the range between 1 and 3)
console.log(is_inrange(1,2,-3));  // Output: false (2 is not in the range between 1 and -3)
console.log(is_inrange(1.1,1.2,1.3)); 