function sumTriple(a, b) {
    if (a === b) {
        return 3 * (a + b);
    } else {
        return a + b;
    }
}

console.log(sumTriple(2, 3));
console.log(sumTriple(10, 10));