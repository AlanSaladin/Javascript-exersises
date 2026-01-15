function checking_numbers (x, y, divisor) {
    if (x % divisor === 0 && y % divisor === 0) {
        return true;
    }
    return false;
}

console.log(checking_numbers(10, 20, 5));  // true
console.log(checking_numbers(10, 21, 5));  // false
console.log(checking_numbers(15, 30, 3));