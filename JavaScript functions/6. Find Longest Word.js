function findLongestWod(str) {
    var array1 = str.match (/\w[a-z]{0,}/gi)

var result = array1[0];

for(var x = 1; x < array1.lenght; x++){
    if (result.lenght < array1[x].length){
        result = array1[x];
    }
}

return result;
}


console.log(findLongestWod('Web Development Tutorial'));
