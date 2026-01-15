function accessArrayElement(arr, index) {

    try {
        const element = arr[index];
        if (element === undefined) {
            throw new RangeError("Index out of bounds.");
        }
        console.log('accessed element:', element);
    } catch (error) {
        if (error instanceof RangeError) {
            console.log('RangeError caught:', error.message);
        } else {
            console.log('An unexpected error occurred:', error.message);
        }
    }
}

const numbers = [10, 20, 30, 40, 50];
accessArrayElement(numbers, 2);  // Output: accessed element: 30
accessArrayElement(numbers, 10); // Output: RangeError caught: Index out of bounds.