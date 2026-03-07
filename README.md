# Balanced Binary Search Tree

This mini-project implements a balanced binary search tree (BST) in JavaScript. A BST allows for fast operations when looking up, inserting, and deleting data items. 

## Core Functionality

The structure of the project relies on a `Node` class that stores data alongside its left and right children, and a `Tree` class that initializes and manages the root node. To simplify balancing operations, the tree does not accept duplicate values.

The `Tree` class features the following methods:

* **`buildTree(array)`**: Takes an array of numbers, removes duplicates, sorts them, and constructs a balanced binary tree.
* **`insert(value)`**: Adds a new node into the tree while preserving the binary search property, ensuring lower values are to the left and greater values are to the right.
* **`deleteItem(value)`**: Removes a specified value from the tree by handling multiple edge cases depending on how many children the targeted node possesses.
* **`includes(value)`**: Returns `true` if the specified value is found within the tree and `false` if it is not.
* **`levelOrderForEach(callback)`**: Traverses the tree in breadth-first level order and executes a callback function on each value.
* **`inOrderForEach(callback)`**: Traverses the tree in depth-first in-order and executes a callback function on each value.
* **`preOrderForEach(callback)`**: Traverses the tree in depth-first pre-order and executes a callback function on each value.
* **`postOrderForEach(callback)`**: Traverses the tree in depth-first post-order and executes a callback function on each value.
* **`height(value)`**: Calculates the height of a node, defined as the number of edges in the longest path from that node down to a leaf node.
* **`depth(value)`**: Calculates the depth of a node, defined as the number of edges in the path from that specific node up to the root node.
* **`isBalanced()`**: Verifies if the tree is balanced by checking that the height difference between the left and right subtrees of every single node is no more than 1.
* **`rebalance()`**: Takes an unbalanced tree, traverses it to create a new array, and rebuilds it into a perfectly balanced tree.

---

## Development Approach

This project was developed using a **Test-Driven Development (TDD)** methodology. Every new piece of logic, traversal algorithm, and tree manipulation method was implemented alongside comprehensive Jest unit tests. This ensured that features like node deletion and rebalancing functioned correctly across all edge cases before moving forward.

---

## Tools Used

* **JavaScript:** The core language used to build the classes and logic.
* **Jest:** The testing framework utilized to drive the TDD workflow and execute unit tests.