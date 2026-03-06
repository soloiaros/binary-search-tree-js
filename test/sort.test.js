import { mergeSort } from "../sort.js";

describe('Test the Merge Sort function', () => {

  it('Sorts simple arrays', () => {
    expect(mergeSort([2, 3, 1])).toStrictEqual([1, 2, 3]);
  });

  it('Works with negatives', () => {
    expect(mergeSort([-2, 3, 1, 8, 9, 0])).toStrictEqual([-2, 0, 1, 3, 8, 9]);
  });

  it('Can take single-entry arrays', () => {
    expect(mergeSort([1])).toStrictEqual([1]);
  });

  it('Can take empty arrays', () => {
    expect(mergeSort([])).toStrictEqual([]);
  });

  it('Can handle duplicating values', () => {
    expect(mergeSort([5, 5, 1, 5, 6])).toStrictEqual([1, 5, 5, 5, 6]);
  });

})