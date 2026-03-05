import { mergeSort } from './sort.js';

class Node {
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

  #findNode (node, value) {
    if (node === null) return null;
    if (node.data === value) return node;
    if (value > node.data) {
      return this.#findNode(node.right, value);
    }
    return this.#findNode(node.left, value);
  }

  includes (value) {
    return Boolean(this.#findNode(this.root, value));
  }

}