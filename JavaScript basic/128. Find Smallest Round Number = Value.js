function nearest_round_number(n) {

    while (n % 10 !== 0) {
        n++;
    }

    return n;
}

console.log(nearest_round_number(23));
console.log(nearest_round_number(30));
console.log(nearest_round_number(37));