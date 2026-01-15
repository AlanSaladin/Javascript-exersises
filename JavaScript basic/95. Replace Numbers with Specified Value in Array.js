function array_element_replace(arr, old_value, new_value) {
  for (var i = 0; i < arr.length; i++) {
    if (arr[i] === old_value) {
      arr[i] = new_value;
    }
  }
    return arr;
}

num= [1, 2, 3, 2, 4, 2, 5];
console.log('original array:' + num);
console.log(array_element_replace(num, 2, 99)); // [1, 99, 3, 99, 4, 99, 5]