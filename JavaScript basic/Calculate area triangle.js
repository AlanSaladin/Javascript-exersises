var sidea = 5;
var sideb = 6;
var sidec = 7;

var s = (sidea + sideb + sidec) / 2;

var area = Math.sqrt(s * (s - sidea) * (s - sideb) * (s - sidec));

console.log("The area of the triangle is " + area);