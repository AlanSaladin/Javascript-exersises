function array_max_difference(arr) {
    var max_result = -0;

    for (var i = 0; i < arr.length; i++) {
        for (var j = 0; j < arr.length; j++) {
            var temp = Math.abs(arr[i] - arr[j]);
            max_result = Math.max(max_result, temp);
        }
    }
    return max_result;
}
console.log(array_max_difference([2, 4, 1, 0])); // 4
console.log(array_max_difference([10, -3, 5, 6, 2]));
console.log(array_max_difference([-1, -5, -3, -4]));