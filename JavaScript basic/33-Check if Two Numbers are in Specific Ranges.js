function numbersInRanges(a, b) {

    if ((a >= 40 && a <= 60) && (b >= 70 && b <= 100)) {
        return true;
    }   else {  
        return false;
    }
}

console.log(numbersInRanges(50, 89));
console.log(numbersInRanges(70, 95));
console.log(numbersInRanges(50, 89));
console.log(numbersInRanges(45, 65));