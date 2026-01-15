function validateStringNotEmpty(str){
    if (str.length ===0){
        throw new Error("The string is empty.");
    }
}

try {
    const string1 = "Hello, World!";
    validateStringNotEmpty(string1);

    const string2 = "";
    validateStringNotEmpty(string2);
} catch (error) {
    console.log('Error caught:', error.message);
}