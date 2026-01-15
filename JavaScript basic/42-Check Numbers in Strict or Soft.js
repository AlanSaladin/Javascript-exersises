function number_order(x, y, z) {
    if (y > x && z > y) {
        return "Strict mode";
    } else if (y >= x && z >= y) {
        return "Soft mode";
    } else {
        return "Undefined";
    }
}

console.log(number_order(10, 15, 31));
console.log(number_order(24, 22, 31));
console.log(number_order(50, 21, 15));