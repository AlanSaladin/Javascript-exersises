function testhundred (n) {
    return (Math.abs(100 - n) <= 20 || Math.abs(400 - n) <= 20);
}

console.log(testhundred(10));
console.log(testhundred(90));
console.log(testhundred(99));
console.log(testhundred(199));
console.log(testhundred(200));