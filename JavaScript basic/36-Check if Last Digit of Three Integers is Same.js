function last_digit(a, b, c) {
    if (a > 0 && b > 0 && c > 0) {
        return (a % 10 == b % 10) && (a % 10 == c % 10);
    } else {
        return false;
    }   
}

console.log(last_digit(20, 30, 400));
console.log(last_digit(-20, 30, 400));
console.log(last_digit(20, -30, 400));
console.log(last_digit(20, 30, -400));