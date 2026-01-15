function contains13(nums) {
    if(nums.indexOf(1) !== -1 || nums.indexOf(3) !== -1) {
        return true;
    } else {
        return false;
    }

}
console.log(contains13([1, 2, 4]));      // Output: true
console.log(contains13([4, 5, 6, 3]));
console.log(contains13([7, 8, 9]));      // Output: false
