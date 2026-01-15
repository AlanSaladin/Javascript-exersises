function lessby20_others(a, b, c) {
    return(
    (a >= 20 && (a < b || a < c)) ||
    (b >= 20 && (b < a || b < c)) ||
    (c >= 20 && (c < b || c < a))
  );
}

console.log(lessby20_others(10, 30, 20));
console.log(lessby20_others(20, 30, 10));
console.log(lessby20_others(20, 10, 30));
console.log(lessby20_others(5, 15, 25));