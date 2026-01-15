function parseJason(jsonString) {
    try {
        const parsedData = JSON.parse(jsonString);
        console.log("Parsed JSON:", parsedData);
    } catch (error) {
        if (error instanceof SyntaxError) {
            console.log("SyntaxError caught:", error.message);
        } else {
            console.log("An unexpected error occurred:", error.message);
        }
    }
}

const validJson = '{"name": "Alice", "age": 30}';
const invalidJson = '{"name": "Bob", "age": 25'; // Missing closing brace