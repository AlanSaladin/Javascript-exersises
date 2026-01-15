function string_chech(str1) {
    if (str1 === null || str1 === undefined || str1.substring(0, 2) === 'Py') {
        return str1;
    } else {
        return 'Py' + str1;
    }
}

console.log(string_check('thon'));
console.log(string_check('Python'));