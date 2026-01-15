function valCheck(a, b) {
    if (!((a % 7 == 0 || a % 11 == 0) && (b % 7 == 0 || b % 11 == 0))) {
        
        return ((a % 7 == 0 || a % 11 == 0) || (b % 7 == 0 || b % 11 == 0));
    } 
    else {
        
        return false;
    }
}
console.log(valCheck(14, 20));
console.log(valCheck(22, 33));
console.log(valCheck(14, 22));
console.log(valCheck(13, 20));