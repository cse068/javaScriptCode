function search(arr, target) {
  start = 0;
  end = arr.length - 1;

  while (start <= end) {
    mid = Math.floor((start + end) / 2);
    if (target === arr[mid]) {
      return mid;
    }
    if (target <= arr[mid]) {
      end = mid - 1;
    } else {
      start = mid + 1;
    }
  }
}

console.log(search([1, 2, 3, 4, 5, 6], 5));
