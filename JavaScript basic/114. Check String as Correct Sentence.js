function isCorrectSentence(input_String) {
    var firstChar = input_String[0];
    var lastChar = input_String[input_String.length - 1];
    return /[A-Z]/.test(firstChar) && lastChar === '.';

}

console.log(is_correct_Sentence("This tool will help you write better English and efficiently corrects texts.")); // Output: true (It's a correct sentence)
console.log(is_correct_Sentence("This tool will help you write better English and efficiently corrects texts")); // Output: false (Missing period at the end)
console.log(is_correct_Sentence("this tool will help you write better English and efficiently corrects texts.")); // Output: false (First letter should be capitalized)