function check_script (str) {
    if (str.length < 6) {
        return str;
    }

    let result_str = str;

    if (str.substring(4, 10) == "Script") {
        result_str = str.substring(0, 4) + str.substring(10);
    }

    return result_str;
}

console.log(check_script("JavaScript"));  // Output: "Java"
console.log(check_script("CoffeeScript"));