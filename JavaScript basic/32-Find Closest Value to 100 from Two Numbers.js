function near_100(a, b) {

    if (a != b){
        x1=Math.abs(a - 100);
        y1=Math.abs(b - 100);
    

    if (x1 < y1){
        return a;
    }

    if (y1 < x1){
        return b;
    }

    return 0;
} else {
    return false;
    }
}

console.log(near_100(90, 89));
console.log(near_100(-90, -89));
console.log(near_100(90, 90));