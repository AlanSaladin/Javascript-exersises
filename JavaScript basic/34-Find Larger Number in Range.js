function max_townums_in_range(x, y) {
    if ((x >= 40 && x <= 60) && (y >= 40 && y <= 60)) {
        if (x === y) {
            return "Both numbers are equal: " + x;
        } else if (x > y) {
            return x + " is larger";
        } else {
            return y + " is larger";
        }
    } else {
        return "Numbers are out of range";
    }
}

console.log(max_townums_in_range(45, 60));  
console.log(max_townums_in_range(25, 60));  
console.log(max_townums_in_range(45, 80));  
console.log(max_townums_in_range(30, 20));