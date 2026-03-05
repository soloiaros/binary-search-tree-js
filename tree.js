import { mergeSort } from './sort.js';

class Node {
  constructor (data = null, up = null, left = null, right = null) {
    this.data = data;
    this.up = up;
    this.left = left;
    this.right = right;
  }
}

export default class Tree {
  constructor (array) {
    const arrayUniqueSorted = mergeSort(Array.from(new Set(array)));
    this.root = this.#buildTree(arrayUniqueSorted);
    console.log(this.root)
  }

  #buildTree (array, parent = null) {
    if (array.length === 1) return new Node(array.at(0), parent, null, null);

    const newNode = new Node();
    const data = array.at(Math.floor(array.length / 2));
    const leftNode = this.#buildTree(array.slice(0, Math.floor(array.length / 2)), newNode);
    const rightNode = array.length > 2 ? this.#buildTree(array.slice(Math.floor(array.length / 2) + 1), newNode) : null;
    
    newNode.data = data;
    newNode.up = parent;
    newNode.left = leftNode;
    newNode.right = rightNode;

    return newNode;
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
    return Boolean(this.#findNode(this.root, value));
  }

  #findNode (node, value) {
    if (node === null) return null;
    if (node.data === value) return node;
    if (value > node.data) {
      return this.#findNode(node.right, value);
    }
    return this.#findNode(node.left, value);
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

}