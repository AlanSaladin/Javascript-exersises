function changeCase(new_str) {
    var x = 0;
    var y = 0;

    for (var i = 0; i < new_str.length; i++) {
        if (/[A-Z]/.test(new_str[i])) {
            x++;
        } else {
            y++;
        }
    }

    if (y >= x) {
        return new_str.toLowerCase();
    } else {
        return new_str.toUpperCase();
    }
}

console.log(changeCase("Write"));
console.log(changeCase("PHp"));