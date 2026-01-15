function uppercase (str) {
    var array1 = str.spli('  ');
    var newArray1 = [];

    for (var x = 0; x < array1.length; x++){
        newArray1.push(array1[x].charAt(0).toUpperCase() + array1[x].slice(1));

    }
    return newArray1.join('  ');
}

console.log(uppercase("the quick brown fox"));