export function mergeSort(array) {
  if (array.length === 1 || array.length === 0) return array;
  let pointerLeft = 0;
  let pointerRight = 0;
  const sortedArray = [];
  const leftPartSorted = mergeSort(array.slice(0, Math.floor(array.length / 2)));
  const rightPartSorted = mergeSort(array.slice(Math.floor(array.length / 2)));
  for (let i = 0; i < array.length; i++) {
    if (pointerLeft >= leftPartSorted.length) {
      sortedArray.push(rightPartSorted.at(pointerRight));
      pointerRight += 1;
    } else if (pointerRight >= rightPartSorted.length) {
      sortedArray.push(leftPartSorted.at(pointerLeft));
      pointerLeft += 1;
    } else {
      if (leftPartSorted.at(pointerLeft) < rightPartSorted.at(pointerRight)) {
        sortedArray.push(leftPartSorted.at(pointerLeft));
        pointerLeft += 1;
      } else {
        sortedArray.push(rightPartSorted.at(pointerRight));
        pointerRight += 1;
      }
    }
  }
  return sortedArray;
}
