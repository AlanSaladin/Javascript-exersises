function evaluateExpression(expr) {
    try {
        const result = eval(expr);
        console.log('Result:', result);
    } catch (error) {
        if (error instanceof EvalError) {
            console.log('EvalError caught:', error.message);
        } else {
            console.log('Error caught:', error.message);
        }
    }
}

evaluateExpression('2 + 2'); // Output: Result: 4
evaluateExpression('invalid code'); // Output: EvalError caught: <error message>