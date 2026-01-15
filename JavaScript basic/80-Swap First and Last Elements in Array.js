function swap(arra) {
    [arra[0], arra[arra.length - 1]] = [arra[arra.length - 1], arra[0]];
    return arra;
}
console.log(swap([1, 2, 3]));
console.log(swap([5, 11, 9]));
console.log(swap([7, 0, 0]));