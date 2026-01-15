function twice30and40(arra1) {
    let a = arra1[0],
    b = arra1[1];
    return (a === 30 && b === 30) || (a === 40 && b === 40);
}
console.log(twice30and40([30, 30]));
console.log(twice30and40([40, 40]));
console.log(twice30and40([30, 40]));