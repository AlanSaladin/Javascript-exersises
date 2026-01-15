function first_last (str1) {
  if (str1.length <= 1) {
    return str1;
  }
}

mid_char = str1.substring(1, str1.length - 1);
  return str1.charAt(str1.length - 1) + mid_char + str1.charAt(0);

  console.log(first_last("ab"));      // Output: "ba"
  console.log(first_last("abc"));
  console.log(first_last("a"));       // Output: "a"
