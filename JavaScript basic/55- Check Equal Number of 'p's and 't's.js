function equal_pt(str) {
    var str_p = str.replace(/[^pP]/g, "").length;
    var str_t = str.replace(/[^tT]/g, "").length;
    var p_num = str_p.length;
    var s_num = str_t.length;
    return p_num === s_num;
}

console.log(equal_pt("paatpss"));
console.log(equal_pt("paatps"));