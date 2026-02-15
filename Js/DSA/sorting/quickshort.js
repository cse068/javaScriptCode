function quickShort(arr) {
  if (arr.length <= 1) {
    return arr;
  }
  const pivot = arr[0];
  let leftArr = [];
  let rightArr = [];

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] < pivot) {
      leftArr.push(arr[i]);
    } else {
      rightArr.push(arr[i]);
    }
  }

  return [...quickShort(leftArr), pivot, ...quickShort(rightArr)];
}

console.log(quickShort([1, 2, 3, 5, 6, 7, 0, 2]));
