function testDigit(n) {
    if (n<40 || n>1000) 
        return false;
    else 
        if (n>=40 && n<=1000)
            return true;
}

console.log(testDigit(20));  
console.log(testDigit(50));  
console.log(testDigit(4000));  
console.log(testDigit(800));