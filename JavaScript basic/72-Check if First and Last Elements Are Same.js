function firstLastSame(nums) {
    var end = nums.length - 1;

    if (nums.length >= 1){
        return nums[0] === nums[end];
    }   else {
        return false;
    }
}

console.log(firstLastSame([10, 20, 30]));  // Output: false
console.log(firstLastSame([10, 20, 10]));
console.log(firstLastSame([10]));          // Output: true