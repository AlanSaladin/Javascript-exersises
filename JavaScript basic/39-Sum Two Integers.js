function sortaSum(a, b) {
    const sum = a + b;
    if (sum >= 50 && sum <= 80) {
        return 65;
    } else {
        return 80;
    }
}

console.log(sortaSum(30, 20));
console.log(sortaSum(90, 80));