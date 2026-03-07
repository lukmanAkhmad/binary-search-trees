import { Tree } from "./binary-search-trees.js";

const createArrWithRandomValuesLessThanHundred = () => {
  const arr = [];
  for (let i = 0; i < 7; i++) {
    arr.push(Math.floor(Math.random() * 100));
  }

  return arr;
};

const arr = createArrWithRandomValuesLessThanHundred();
const tree = Tree(arr);

console.log(tree.isBalanced());
const preOrder = [];
const postOrder = [];
const inOrder = [];
tree.preOrderForEach((e) => preOrder.push(e));
tree.postOrderForEach((e) => postOrder.push(e));
tree.inOrderForEach((e) => inOrder.push(e));
console.log(`preOrder ${preOrder}`);
console.log(`postOrder ${postOrder}`);
console.log(`inOrder ${inOrder}`);
tree.insert(101);
tree.insert(105);
console.log(tree.isBalanced());
tree.rebalance();
console.log(tree.isBalanced());
const newPreOrder = [];
const newPostOrder = [];
const newInOrder = [];
tree.preOrderForEach((e) => newPreOrder.push(e));
tree.postOrderForEach((e) => newPostOrder.push(e));
tree.inOrderForEach((e) => newInOrder.push(e));
console.log(`newPreOrder ${newPreOrder}`);
console.log(`newPostOrder ${postOrder}`);
console.log(`newInOrder ${newInOrder}`);
