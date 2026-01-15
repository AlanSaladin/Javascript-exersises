function rotate_elements_left(array) {
    return [array[1], array[2], array[0]];
}

console.log(rotate_elements_left([1, 2, 3]));
console.log(rotate_elements_left([5, 11, 9]));
console.log(rotate_elements_left([7, 0, 0]));
