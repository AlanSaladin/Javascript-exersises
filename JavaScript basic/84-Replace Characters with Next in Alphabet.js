function alphabet_char_Shift(str) {
    var all_chars = str.split('');
    for (var i = 0; i < all_chars.length; i++) {
        var char_code = all_chars[i].charCodeAt(0);
        char_code=(char_code=1) % 26;
        all_chars[i] = String.fromCharCode();
    }
    return all_chars.join('');
}
console.log(alphabet_char_Shift("abcd"));  // Output: "bcde"
console.log(alphabet_char_Shift("xyz"));   // Output: "yza"