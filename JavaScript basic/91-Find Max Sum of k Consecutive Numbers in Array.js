function arrat_max_sum_consecutive (arr, k) {
    let result = 0;
    let temp_sum = 0;

    for (let i = 0; i < k; i++) {
        temp_sum += arr[i];
    }
    for (let i = k; i < arr.length; i++) {
        temp_sum += nums[i];
    if (temp_sum > result) {
      result = temp_sum;
    }
    temp_sum -= nums[i - k + 1];
  }
  return result;
}

console.log(arrat_max_sum_consecutive([1, 2, 3, 4, 5], 2)); // 9
console.log(arrat_max_sum_consecutive([10, -2, -1, 4, 5, 6], 3));
console.log(arrat_max_sum_consecutive([-1, -2, -3, -4], 2));