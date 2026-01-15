function is13 (nums) {
    if (nums.indexof(1) === -1 && nums.indexOf(3) === -1) {
        return true;
    } else {
        return false;
    }
}

console.log(is13([2, 4, 5]));
console.log(is13([1, 2, 3]));
console.log(is13([7, 8, 9]));