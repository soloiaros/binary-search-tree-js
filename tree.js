import { mergeSort } from './sort.js';
import { Queue } from './linear.js';

export class Node {
  constructor (data, left, right) {
    this.data = data;
    this.left = left;
    this.right = right;
  }
}

export default class Tree {
  constructor (array) {
    const arrayUniqueSorted = mergeSort(Array.from(new Set(array)));
    this.root = this.#buildTree(arrayUniqueSorted);
  }

  #buildTree (array) {
    if (array.length === 1) return new Node(array.at(0), null, null);

    const data = array.at(Math.floor(array.length / 2));
    const leftNode = this.#buildTree(array.slice(0, Math.floor(array.length / 2)));
    const rightNode = array.length > 2 ? this.#buildTree(array.slice(Math.floor(array.length / 2) + 1)) : null;
    return new Node(data, leftNode, rightNode);
  }

  #prettyPrint (node, prefix = '', isLeft = true) {
    if (node === null || node === undefined) {
      return;
    }

    this.#prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
    console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.data}`);
    this.#prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
  }

  visualRepresentation () {
    this.#prettyPrint(this.root);
  }

  includes (value) {
    return Boolean(this.findNode(value));
  }

  findNode (value, node = this.root) {
    if (node === null) return null;
    if (node.data === value) return node;
    if (value > node.data) {
      return this.findNode(value, node.right);
    }
    return this.findNode(value, node.left);
  }

  insert (value) {
    const parent = this.#findInsertionNode(this.root, value);
    if (value > parent.data) parent.right = new Node(value, null, null);
    else if (value < parent.data) parent.left = new Node(value, null, null);
  }

  #findInsertionNode (node, newNodeValue) {
    if ((newNodeValue <= node.data && node.left === null) || (newNodeValue > node.data && node.right === null)) return node;
    return newNodeValue <= node.data ? this.#findInsertionNode(node.left, newNodeValue) : this.#findInsertionNode(node.right, newNodeValue);
  }

  deleteItem (value) {
    if (!this.includes(value)) return;

    let parentNode, targetNode;
    if (this.root.data === value) {
      parentNode = new Node(null, this.root, null);
      targetNode = this.root;
    } else {
      parentNode = this.#findParentNode(this.root, value);
      targetNode = this.findNode(value);
    }

    // Case where the target has no children (just deleting it)
    if (targetNode.left === null && targetNode.right === null) {
      parentNode.left.data === value ? parentNode.left = null : parentNode.right = null;
    }
    // Cases where it has only one child (connect the parent to the child)
    else if (targetNode.left === null && targetNode.right !== null) {
      parentNode.left.data === value ? parentNode.left = targetNode.right : parentNode.right = targetNode.right;
    }
    else if (targetNode.right === null && targetNode.left !== null) {
      parentNode.left.data === value ? parentNode.left = targetNode.left : parentNode.right = targetNode.left;
    }
    // Case where the node has both children (find successor or predecessor and "move" it to the target's place)
    else {
      const successor = this.#findInorderSuccessor(targetNode.right);
      const successorParent = this.#findParentNode(this.root, successor.data);
      successorParent.left.data === successor.data ? successorParent.left = null : successorParent.right = null;
      targetNode.data = successor.data;
    }
  }

  #findParentNode (node, targetValue) {
    if (node.right === null && node.left === null) return null;
    if (node.left.data === targetValue || node.right.data === targetValue) return node;
    if (targetValue > node.data) {
      return this.#findParentNode(node.right, targetValue);
    }
    return this.#findParentNode(node.left, targetValue);
  }

  #findInorderSuccessor (node) {
    if (node.left === null) return node;
    else return this.#findInorderSuccessor(node.left);
  }

  levelOrderForEach (callback, queue = new Queue(this.root)) {
    const node = queue.dequeue();

    if (!node) return;

    callback(node);
    if (node.left !== null) queue.enqueue(node.left);
    if (node.right !== null) queue.enqueue(node.right);
    this.levelOrderForEach(callback, queue);
  }

  inOrderForEach (callback, node = this.root) {
    if (!node) return;

    this.inOrderForEach(callback, node.left);
    callback(node);
    this.inOrderForEach(callback, node.right);
  }

  preOrderForEach (callback, node = this.root) {
    if (!node) return;

    callback(node);
    this.preOrderForEach(callback, node.left);
    this.preOrderForEach(callback, node.right);
  }

  postOrderForEach (callback, node = this.root) {
    if (!node) return;

    this.postOrderForEach(callback, node.left);
    this.postOrderForEach(callback, node.right);
    callback(node);
  }

  height (value, node = this.findNode(value)) {
    if (!this.includes(value)) return undefined;
    if (node === null) return -1;

    const leftHeight = this.height(value, node.left);
    const rightHeight = this.height(value, node.right);
    return leftHeight > rightHeight ? leftHeight + 1 : rightHeight + 1;
  }

  depth (value, node = this.root) {
    if (!this.includes(value)) return undefined;
    if (node === null) return undefined;
    if (node.data === value) return 0;

    const leftSubtree = this.depth(value, node.left);
    const rightSubtree = this.depth(value, node.right);
    if (leftSubtree === undefined && rightSubtree === undefined) return undefined;
    return leftSubtree === undefined ? rightSubtree + 1 : leftSubtree + 1;
  }

  isBalanced () {
    return this.#isBalancedRecur() ? true : false;
  }

  #isBalancedRecur (node = this.root) {
    if (node === null) return 1;

    const leftSubtreeSum = this.#isBalancedRecur(node.left);
    const rightSubtreeSum = this.#isBalancedRecur(node.right);
    if (leftSubtreeSum === false || rightSubtreeSum == false || Math.abs(leftSubtreeSum - rightSubtreeSum) > 1) return false;
    return leftSubtreeSum + rightSubtreeSum;
  }

  rebalance () {
    const sortedValues = mergeSort(this.extractNodes());
    this.root = this.#buildTree(sortedValues);
  }

  // Use in-order traversal to extract all nodes
  extractNodes (node = this.root, allNodes = []) {
    if (!node) return;

    this.extractNodes(node.left, allNodes);
    allNodes.push(node.data);
    this.extractNodes(node.right, allNodes);
    return allNodes
  }

}
