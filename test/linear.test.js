import { Queue } from "../linear.js";

describe('Test custom linear data types', () => {

  it('Queue is defined', () => {
    expect(() => {let q = new Queue()}).not.toThrow();
  });

  it('Can addnew nodes to queue', () => {
    const q = new Queue();
    q.enqueue('A');
    q.enqueue('B');
    q.enqueue('C');
    expect(q.items.length).toBe(3);
  });

})