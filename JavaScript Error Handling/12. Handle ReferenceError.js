function accessVariable() {
    try {
        console.log(undefinedVariable);
    } catch (error) {
        if (error instanceof ReferenceError) {
            console.log('ReferenceError caught:', error.message);
        } else {
            console.log('An unexpected error occurred:', error.message);
        }
    }
}
accessVariable(); // Output: ReferenceError caught: undefinedVariable is not defined