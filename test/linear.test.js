import { Queue, Stack } from "../linear.js";

describe('Test custom queue data type', () => {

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

  it('Adds to the end', () => {
    const q = new Queue();
    q.enqueue('A');
    q.enqueue('B');
    q.enqueue('C');
    expect(q.items.at(-1)).toBe('C');
  });

  it('Pops from the start', () => {
    const q = new Queue();
    q.enqueue('A');
    q.enqueue('B');
    q.enqueue('C');
    expect(q.dequeue()).toBe('A');
  });

  it('Accepts initial input', () => {
    const q = new Queue(9, 8, 4);
    q.enqueue('A');
    q.enqueue('B');
    q.enqueue('C');
    expect(q.items.length).toBe(6);
  });

});
