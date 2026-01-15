function reverse3(array) {
    return array.map((element,idx,arr) => arr[arr.length - 1 - idx]);
}

console.log(reverse3([1, 2, 3]));
console.log(reverse3([5, 11, 9]));
console.log(reverse3([7, 0, 0]));