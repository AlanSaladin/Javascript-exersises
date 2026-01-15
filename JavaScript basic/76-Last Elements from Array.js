function started(nums) {
    var array1 = [];
    array1.push(nums[0], nums[nums.length - 1]);
    return array1;
}

console.log(started([1, 2, 3]));
console.log(started([5, 11, 9]));
console.log(started([7, 0, 0]));