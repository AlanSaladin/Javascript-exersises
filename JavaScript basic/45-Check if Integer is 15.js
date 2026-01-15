function testNumber(x,y) {
    return (x === 15 || y === 15 || (x + y) === 15 || Math.abs(x - y) === 15);
}

console.log(testNumber(15, 5));
console.log(testNumber(5, 10));
console.log(testNumber(5, 5));
console.log(testNumber(25, 10));
console.log(testNumber(10, 25));
console.log(testNumber(10, 5));
console.log(testNumber(10, 20));
console.log(testNumber(10, 30));
console.log(testNumber(5, 30));
console.log(testNumber(5, 20));
console.log(testNumber(5, 15));
console.log(testNumber(20, 5));