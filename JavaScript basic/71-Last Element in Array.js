function firstlast1 (nums) {
    var end_pos = nums.length - 1;
    return nums[0]==1 || nums[end_pos]==1;
}
console.log(firstlast1([1, 2, 3]));      // Output: true
console.log(firstlast1([7, 2, 1]));
console.log(firstlast1([3, 4, 5]));      // Output: false