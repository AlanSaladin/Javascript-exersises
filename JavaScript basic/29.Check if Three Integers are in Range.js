function checkThreeIntegersInRange(a, b, c) {
    return (a >= 20 && a <= 99) && (b >= 20 && b <= 99) && (c >= 20 && c <= 99);
}

console.log(checkThreeIntegersInRange(50, 90, 99));
console.log(checkThreeIntegersInRange(5, 9, 199));
console.log(checkThreeIntegersInRange(65, 89, 199));
console.log(checkThreeIntegersInRange(65, 9, 199));    