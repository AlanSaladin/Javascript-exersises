function timeConvert(num) {
    var hours = Math.floor(num / 60);
    var minutes = num % 60;
    return hours + ":" + minutes;
}

console.log(timeConvert(200));
console.log(timeConvert(360));
console.log(timeConvert(90));