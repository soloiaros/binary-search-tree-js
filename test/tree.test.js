import Tree, { Node } from "../tree.js";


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

  it('Inserts a value', () => {
    const test = new Tree([1, 3, 2, 5, 9999]);
    test.insert(-100);
    expect(test.includes(-100)).toBeTruthy();
  });

  it('Inserts a value at the correct position', () => {
    const test = new Tree([1, 5, 2]);
    test.insert(-100);
    test.insert(100);
    test.insert(3);
    expect(test.root.left.left.data).toBe(-100);
    expect(test.root.right.left.data).toBe(3);
    expect(test.root.right.right.data).toBe(100);
  });

  it('Remove a leaf node', () => {
    const test = new Tree([1, 3, 2, 5, 9999]);
    test.deleteItem(1);
    expect(test.includes(1)).toBeFalsy();
  });

  it('Remove a single-child node', () => {
    const test = new Tree([1, 3, 2, 5, 9999]);
    test.deleteItem(2);
    expect(test.includes(2)).toBeFalsy();
    expect(test.root.left.data).toBe(1);
  });

  it('Remove a double-child node', () => {
    const test = new Tree([1, 2, 3, 4, 8, 9, 15]);
    test.deleteItem(2);
    expect(test.includes(2)).toBeFalsy();
    expect(test.root.left.data).toBe(3);
    expect(test.root.left.left.data).toBe(1);
    expect(test.root.left.right).toBeFalsy();
  });

  it('Remove a double-child node that is the root', () => {
    const test = new Tree([1, 2, 3, 4, 8, 9, 15]);
    test.deleteItem(4);
    expect(test.includes(4)).toBeFalsy();
    expect(test.root.data).toBe(8);
  });

  it('Do nothing when removing a non-existent node', () => {
    const test = new Tree([1, 2, 3, 4, 8, 9, 15]);
    expect(() => {test.deleteItem(-100)}).not.toThrow();
  });

  it('Do nothing when inserting an existing node', () => {
    const test = new Tree([1, 2, 3]);
    test.insert(3);
    expect(test.root.data).toBe(2);
    expect(test.root.left.data).toBe(1);
    expect(test.root.right.data).toBe(3);
    expect(test.root.right.left).toBeFalsy();
    expect(test.root.right.right).toBeFalsy();
    expect(test.root.right.left).toBeFalsy();
    expect(test.root.right.right).toBeFalsy();
  });

  it('Breath-First for each (levelOrderForEach) WORKS', () => {
    const test = new Tree([1, 2, 3, 4, 5, 6, 7]);
    const callback = (node) => { node.data += 13 };
    test.levelOrderForEach(callback);
    expect(test.root.data).toBe(17);
    expect(test.root.left.data).toBe(15);
    expect(test.root.left.right.data).toBe(16);
    expect(test.root.right.data).toBe(19);
  });

  it('Breath-First for each (levelOrderForEach) WORKS IN CORRECT ORDER', () => {
    const test = new Tree([1, 2, 3, 4, 5, 6, 7]);
    const callOrder = [];
    const callback = (node) => { callOrder.push(node.data) };
    test.levelOrderForEach(callback);
    expect(callOrder).toStrictEqual([4, 2, 6, 1, 3, 5, 7]);
  });

  it('Throws if no callback is provided', () => {
    const test = new Tree([1, 2, 3]);
    expect(() => {test.levelOrderForEach()}).toThrow();
  });

  it('inOrderForEach WORKS', () => {
    const test = new Tree([1, 2, 3, 4, 5, 6, 7]);
    const callback = (node) => { node.data += 13 };
    test.inOrderForEach(callback);
    expect(test.root.data).toBe(17);
    expect(test.root.left.data).toBe(15);
    expect(test.root.left.right.data).toBe(16);
    expect(test.root.right.data).toBe(19);
  });

  it('inOrderForEach WORKS IN CORRECT ORDER', () => {
    const test = new Tree([1, 2, 3, 4, 5, 6, 7]);
    const callOrder = [];
    const callback = (node) => { callOrder.push(node.data) };
    test.inOrderForEach(callback);
    expect(callOrder).toStrictEqual([1, 2, 3, 4, 5, 6, 7]);
  });

  it('preOrderForEach WORKS', () => {
    const test = new Tree([1, 2, 3, 4, 5, 6, 7]);
    const callback = (node) => { node.data += 13 };
    test.preOrderForEach(callback);
    expect(test.root.data).toBe(17);
    expect(test.root.left.data).toBe(15);
    expect(test.root.left.right.data).toBe(16);
    expect(test.root.right.data).toBe(19);
  });

  it('preOrderForEach WORKS IN CORRECT ORDER', () => {
    const test = new Tree([1, 2, 3, 4, 5, 6, 7]);
    const callOrder = [];
    const callback = (node) => { callOrder.push(node.data) };
    test.preOrderForEach(callback);
    expect(callOrder).toStrictEqual([4, 2, 1, 3, 6, 5, 7]);
  });

  it('postOrderForEach WORKS', () => {
    const test = new Tree([1, 2, 3, 4, 5, 6, 7]);
    const callback = (node) => { node.data += 13 };
    test.postOrderForEach(callback);
    expect(test.root.data).toBe(17);
    expect(test.root.left.data).toBe(15);
    expect(test.root.left.right.data).toBe(16);
    expect(test.root.right.data).toBe(19);
  });

  it('postOrderForEach WORKS IN CORRECT ORDER', () => {
    const test = new Tree([1, 2, 3, 4, 5, 6, 7]);
    const callOrder = [];
    const callback = (node) => { callOrder.push(node.data) };
    test.postOrderForEach(callback);
    expect(callOrder).toStrictEqual([1, 3, 2, 5, 7, 6, 4]);
  });

  it('Height method returns correct height for nodes', () => {
    const test = new Tree([1, 2, 3, 4, 5, 6, 7, 8]);
    expect(test.height(6)).toBe(0);
    expect(test.height(3)).toBe(2);
    expect(test.height(5)).toBe(3);
    expect(test.height(7)).toBe(1);
    expect(test.height(2)).toBe(1);
    expect(test.height(1)).toBe(0);
  });

  it('Height of an unexisting node returns undefined', () => {
    const test = new Tree([1, 2, 3]);
    expect(test.height(999)).toBeUndefined();
  });

  it('Depth method returns correct depth for nodes', () => {
    const test = new Tree([1, 2, 3, 4, 5, 6, 7, 8]);
    expect(test.depth(6)).toBe(2);
    expect(test.depth(8)).toBe(2);
    expect(test.depth(3)).toBe(1);
    expect(test.depth(5)).toBe(0);
    expect(test.depth(7)).toBe(1);
    expect(test.depth(4)).toBe(2);
    expect(test.depth(2)).toBe(2);
    expect(test.depth(1)).toBe(3);
  });

  it('Depth of an unexisting node returns undefined', () => {
    const test = new Tree([1, 2, 3]);
    expect(test.depth(999)).toBeUndefined();
  });

  it('isBalanced returns TRUE on balanced trees', () => {
    const test = new Tree([1, 2, 3]);
    const test2 = new Tree([1, 2, 3, 5, 6, 7]);
    expect(test.isBalanced()).toBeTruthy();
    expect(test2.isBalanced()).toBeTruthy();
  });

  it('isBalanced returns FALSE on unbalanced trees', () => {
    const test = new Tree([1, 2, 3]);
    test.findNode(1).left = new Node(-5, null, null);
    test.findNode(-5).left = new Node(-10, null, null);
    test.findNode(-10).left = new Node(-15, null, null);
    expect(test.isBalanced()).toBeFalsy();
  });

  it('Rebalance works for unbalanced trees', () => {
    const test = new Tree([1, 2, 3]);
    test.findNode(1).left = new Node(-5, null, null);
    test.findNode(-5).left = new Node(-10, null, null);
    test.findNode(-10).left = new Node(-15, null, null);
    expect(test.isBalanced()).toBeFalsy();
    test.rebalance();
    expect(test.isBalanced()).toBeTruthy();
  });

  it('Rebalance does not alter already balanced trees', () => {
    const test = new Tree([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    expect(test.isBalanced()).toBeTruthy();
    test.rebalance();
    expect(test.isBalanced()).toBeTruthy();
  });

  it('extractNodes works as expected', () => {
    const test = new Tree([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    const allValues = test.extractNodes();
    expect(Array.isArray(allValues)).toBeTruthy();
    expect(allValues).toHaveLength(9);
    expect(allValues).toEqual(expect.arrayContaining([1, 2, 3, 4, 5, 6, 7, 8, 9]));
  })

})