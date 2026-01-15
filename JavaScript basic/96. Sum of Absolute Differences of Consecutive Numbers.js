function sumAdjacentDifference(arr) {
    var result = 0;
    for (var i = 0; i < arr.length - 1; i++) {
        result += Math.abs(arr[i] - arr[i + 1]);
    }
    return result;
}
console.log(sumAdjacentDifference([2, 4, 1, 0])); // 7