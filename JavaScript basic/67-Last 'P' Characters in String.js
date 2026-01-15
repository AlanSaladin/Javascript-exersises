function nop (str) {

    let start_pos = 0;
    let end_pos = str.length;

    if (str.length > 0 && str.charAt(0) === 'p') {
        start_pos = 1;
    }

    if (str.length > 1 && str.charAt(str.length - 1) === 'p') {
        end_pos--;
    }

    return str.substring(start_pos, end_pos);
}

console.log(nop("pynhp"));
console.log(nop("pythonp"));
console.log(nop("java"));