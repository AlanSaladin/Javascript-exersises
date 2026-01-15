function volwel_count(str) {
    return str.replace(/[^aeiouAEIOU]/g, "").length;
}

console.log(volwel_count("w3resource.com"));
console.log(volwel_count("Phyton"));
console.log(volwel_count("JavaScript is fun"));