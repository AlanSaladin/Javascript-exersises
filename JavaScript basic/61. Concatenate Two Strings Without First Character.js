function concatenate(str1, str2) {
    str1 = str1.substring(1, str1.length);
    str2 = str2.substring(1, str2.length);
    return str1 + str2;
}

console.log(concatenate("Python", "JS"));  // Output: "ythonS"
console.log(concatenate("A", "B"));
console.log(concatenate("AA", "BB"));  // Output: ""
