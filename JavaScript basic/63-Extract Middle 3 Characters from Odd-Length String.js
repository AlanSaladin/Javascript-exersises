function middle_three(str) {
    if (str.length % 2 !== 0){
        mid = (str.length + 1) / 2;
        return str.substring(mid - 2, mid + 1);
    }
    return str;
}

console.log(middle_three("abcdefg"));  // Output: "tho"
console.log(middle_three("HTML5"));
console.log(middle_three("PHP"));  // Output: "JS"
console.log(middle_three("Python"));  // Output: "ddl"
console.log(middle_three("Exercises"));  // Output: "A"