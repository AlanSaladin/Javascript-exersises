function threeNumbers(a, b, c) {
    if (a == b && b == c) {
        return 30;
    }

    if (a == b || b == c || a == c) {
        return 40;
    }
    return 20;
}

console.log(threeNumbers(8, 8, 8));
console.log(threeNumbers(8, 8, 18));
console.log(threeNumbers(8, 7, 18));