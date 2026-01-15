function examStatus(totalMarks, isExam) {
    if(isExam) {
        return totalMarks >= 90;
    } else {
        return totalMarks >= 89 && totalMarks <= 100;
    }
}
console.log(examStatus("78", ""));   // true
console.log(examStatus("89", "true")); 
console.log(examStatus("99", "true"));