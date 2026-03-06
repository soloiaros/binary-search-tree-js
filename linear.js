export class Queue {
  constructor(...initItems) {
    this.items = initItems ? initItems : [];
  }

  enqueue(value) {
    this.items.push(value);
  }

  dequeue() {
    return this.items.shift();
  }
}