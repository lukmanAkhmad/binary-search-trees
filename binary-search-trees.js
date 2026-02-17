function Node(dataVal = null) {
  const data = dataVal;
  const leftChild = null;
  const rightChild = null;

  return {
    data,
    leftChild,
    rightChild,
  };
}

const Queue = () => {
  let items = {};
  let headIndex = 0;
  let tailIndex = 0;

  const enqueue = (item) => {
    items[tailIndex] = item;
    tailIndex++;
  };

  const dequeue = () => {
    if (isEmpty()) return null;

    const item = items[headIndex];

    delete items[headIndex];
    headIndex++;

    return item;
  };

  const isEmpty = () => tailIndex === headIndex;

  const size = () => tailIndex - headIndex;

  return { enqueue, dequeue, isEmpty };
};

function Tree(arr) {
  const buildTree = (arr) => {
    const sortArrWithoutDuplicate = arr
      .sort((a, b) => a - b)
      .filter((el, indx, arr) => el !== arr[indx - 1]);
    const start = 0;
    const end = sortArrWithoutDuplicate.length - 1;
    if (start > end) return null;

    const mid = Math.floor((start + end) / 2);
    const root = Node(sortArrWithoutDuplicate[mid]);

    root.leftChild = buildTree(sortArrWithoutDuplicate.slice(0, mid));
    root.rightChild = buildTree(sortArrWithoutDuplicate.slice(mid + 1));

    return root;
  };

  const prettyPrint = (node, prefix = "", isLeft = true) => {
    if (node === null || node === undefined) {
      return;
    }

    prettyPrint(node.rightChild, `${prefix}${isLeft ? "│   " : "    "}`, false);
    console.log(`${prefix}${isLeft ? "└── " : "┌── "}${node.data}`);
    prettyPrint(node.leftChild, `${prefix}${isLeft ? "    " : "│   "}`, true);
  };

  const getHeight = (root, h) => {
    if (root === null) return h - 1;

    return Math.max(
      getHeight(root.leftChild, h + 1),
      getHeight(root.rightChild, h + 1),
    );
  };

  const levelOrder = (root) => {
    const q = Queue();

    let allNode = [];

    q.enqueue([root, 0]);

    let lastLevel = 0;

    const height = getHeight(root, 0);

    while (!q.isEmpty()) {
      let [node, lvl] = q.dequeue();

      if (lvl > lastLevel) {
        lastLevel = lvl;
      }

      if (lvl > height) break;

      if (node.data !== -1) allNode.push(node.data);

      if (node.data === -1) continue;

      if (node.leftChild === null) {
        q.enqueue([Node(-1), lvl + 1]);
      } else {
        q.enqueue([node.leftChild, lvl + 1]);
      }

      if (node.rightChild === null) {
        q.enqueue([Node(-1), lvl + 1]);
      } else {
        q.enqueue([node.rightChild, lvl + 1]);
      }
    }

    return allNode;
  };

  const includes = (value) => {
    const eachNode = levelOrder(root);

    return eachNode.includes(value);
  };

  const root = buildTree(arr);
  prettyPrint(root);

  return {
    includes,
  };
}

const arr = [1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324];
// const arr = [1, 5, 9, 14, 23, 27];
const tree = Tree(arr);
console.log(tree.includes(9));
