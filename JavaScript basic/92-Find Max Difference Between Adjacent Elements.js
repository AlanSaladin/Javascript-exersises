function max_difference(arr) {
    var maxDiff = -1;
    var temp;

    for (var i = 0; i < arr.length - 1; i++) {
        temp = Math.abs(arr[i] - arr[i + 1]);
        maxDiff = Math.max(maxDiff, temp);
    }
    return maxDiff;
}

console.log(max_difference([2, 4, 1, 0])); // 3
console.log(max_difference([10, -3, 5, 6, 2]));
console.log(max_difference([-1, -5, -3, -4]));