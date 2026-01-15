function validateArrayNotEmpty(arr) {
    if (arr.length === 0) {
        throw new Error("Array cannot be empty.");
    }

}

try {
    const nums1 = [1, 2, 3,4];
    validateArrayNotEmpty(nums1);

    const nums2 = [];
    validateArrayNotEmpty(nums2);
} catch (error) {
    console.log('Error caught:', error.message);
}