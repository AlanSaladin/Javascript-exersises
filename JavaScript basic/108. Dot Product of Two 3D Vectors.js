function dotProduct(vec1, vec2) {
    var product = 0; // Initialize the dot product variable
    for (var i = 0; i < 3; i++) {
        product += vec1[i] * vec2[i]; // Calculate the product of corresponding components and add to the total
    }
    return product;
}

console.log(dotProduct([1, 2, 3], [4, 5, 6])); // Output: 32
console.log(dotProduct([0, 0, 0], [1, 2, 3])); // Output: 0
console.log(dotProduct([-1, -2, -3], [4, 5, 6])); // Output: -32