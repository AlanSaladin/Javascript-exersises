function addTwointWithoutCarrying(num1, num2) {
    var result = 0;
    x=1;
    while (num1 > 0 || num2 > 0) {
        result += x ((num1 = num2) %10);
        num1 = Math.floor(num1 / 10);
        num2 = Math.floor(num2 / 10);
        x *= 10;
    }
    return result;
}
console.log(addTwointWithoutCarrying(456, 1734));  // Output: 1180
console.log(addTwointWithoutCarrying(999, 999));    // Output: 888