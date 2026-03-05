import Tree from "./tree.js";


describe('Test the Binary Tree methods', () => {

  it('Root generation function defined', () => {
    const test = new Tree([1, 3, 2]);
    expect(test.root).not.toBeFalsy();
  });

  it('Generates root node on init', () => {
    const test = new Tree([1, 3, 2, 6]);
    expect(test.root.constructor.name).toBe('Node');
  });

  it('Generates CORRECT root node on init - ex.1', () => {
    const test = new Tree([1, 3, 2, 99999]);
    expect(test.root.data).toBe(3);
    expect(test.root.left.data).toBe(2);
    expect(test.root.left.left.data).toBe(1);
    expect(test.root.right.data).toBe(99999);
  });

  it('Generates CORRECT root node on init - ex.2', () => {
    const test = new Tree([1, 3, 2, 99999, 5]);
    expect(test.root.data).toBe(3);
    expect(test.root.left.data).toBe(2);
    expect(test.root.left.left.data).toBe(1);
    expect(test.root.right.data).toBe(99999);
    expect(test.root.right.left.data).toBe(5);
  });

  it('Can find existing node', () => {
    const test = new Tree([1, 3, 2, 5, 9999]);
    expect(test.includes(2)).toBeTruthy();
    expect(test.includes(3)).toBeTruthy();
    expect(test.includes(1)).toBeTruthy();
    expect(test.includes(5)).toBeTruthy();
    expect(test.includes(9999)).toBeTruthy();
  });

  it('Cannot find missing node', () => {
    const test = new Tree([1, 3, 2, 5, 9999]);
    expect(test.includes(8)).toBeFalsy();
    expect(test.includes(-100)).toBeFalsy();
  });

})