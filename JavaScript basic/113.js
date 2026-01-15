function intSum(num) {
    var sum = 0;
    while (num > 0) {
        sum += num;
        num = Math.floor(num / 2);
    }
    return sum;
}

console.log(intSum(8));
console.log(intSum(9));
console.log(intSum(26));