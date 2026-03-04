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

  it('Generates CORRECT root node on init', () => {
    const test = new Tree([1, 3, 2]);
    expect(test.root.data).toBe(2);
    expect(test.root.left.data).toBe(1);
    expect(test.root.right.data).toBe(3);
  });

})