function alternateSums(arr) {
    var result = [0, 0];
    for (var i = 0; i < arr.length; i++) {
        if (i % 2 ) result [1] += arr[i];
        else result[0] += arr[i];
    }
        return result;
}

console.log(alternateSums([50, 60, 60, 45, 70]));