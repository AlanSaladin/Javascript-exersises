function check_char(str1, char) {
    let ctr = 0;
    for(let i = 0; i < str1.length; i++) {
        if ((str1.charAt(i) == char) && (i >= 2 && i <= 4)) {
            ctr += 1;
            break
        }
    }
    if (ctr == 1) {
        return true;
    } else {
        return false;
    }
}

console.log(check_char("Python", "t"));
console.log(check_char("JavaScript", "a"));
console.log(check_char("JavaScript", "S"));
console.log(check_char("Conosole", "o"));
console.log(check_char("Console", "C"));
console.log(check_char("Console", "e"));