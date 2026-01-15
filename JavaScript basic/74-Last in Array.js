function allMax (nums) {
    var max_val = nums[0] > nums[2] ? nums[0] : nums[2];

    nums[0] = max_val;
    nums[1] = max_val;
    nums[2] = max_val;
    return nums;
}

console.log(allMax([1, 2, 3]));
console.log(allMax([11, 5, 9]));
console.log(allMax([2, 2, 2]));