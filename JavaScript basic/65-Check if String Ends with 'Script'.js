function end_script(str) {
    if (str.substring(str.length - 6) === "Script") {
        return true;
    } else {
        return false;
    }

}
console.log(end_script("JavaScript"));  // Output: true
console.log(end_script("Java Script"));
console.log(end_script("Java Scripts"));  // Output: true