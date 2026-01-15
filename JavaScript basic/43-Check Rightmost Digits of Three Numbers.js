function same_last_digit(x, y, z) {

    return (x % 10 === y % 10) ||
           (x % 10 === z % 10) ||
           (y % 10 === z % 10);
}

console.log(same_last_digit(23, 19, 13)); 
console.log(same_last_digit(23, 19, 12));
console.log(same_last_digit(23, 19, 3));   