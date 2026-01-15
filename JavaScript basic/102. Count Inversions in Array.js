function numberOfInversions(arr) {
    var ctr = 0;

    for (var i = 0; i < arr.length - 1; i++) {
        for (var j = i + 1; j < arr.length; j++) {
            if (arr[i] > arr[j]) {
                ctr++;
            }
        }
    }
    return ctr;
}

console.log(numberOfInversions([2, 3, 8, 6, 1])); // Output: 5
console.log(numberOfInversions([1, 2, 3, 4, 5]));
console.log(numberOfInversions([5, 4, 3, 2, 1]));