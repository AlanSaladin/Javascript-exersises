function arr_pairs(arr) {
    var result = 0; // Initialize the counter for valid pairs

    for (var i = 0; i < arr.length - 1; i++) {
        for (var j = i + 1; j < arr.length; j++) {
            if (arr[j] % arr[i] === 0) {
                result++; // Increment the counter if the pair is valid
            }
        }
    }

    return result; // Return the total count of valid pairs
}

console.log(arr_pairs([1, 2, 3, 4, 5]));
console.log(arr_pairs([2, 4, 6, 8]));
console.log(arr_pairs([1, 3, 5, 7]));