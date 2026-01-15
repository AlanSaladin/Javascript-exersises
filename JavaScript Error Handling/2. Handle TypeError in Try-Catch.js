try {
    const undefinedObject = undefined;
    console.log(undefinedObject.property);

}
catch (error) {
    if (error instanceof TypeError) {
        console.log('TypeError caught:', error.message);
    } else {
        throw error;
    }
}