function difference_values(ara, n){
    var maxVal = -1;
    for (var i = 0; i <ara.length; i++){
        for (var j = i + 1; j < ara.length; j++){
            var x = Math.abs(ara[i] - ara[j]);
            if(x <= n){
                maxVal = Math.max(maxVal, x);
            }   
        }    }
    return maxVal;
}

console.log(difference_values([1, 3, 15, 11, 2], 3));
console.log(difference_values([4, 8, 12, 16], 4));
console.log(difference_values([1, 6, 11, 16], 5));