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

function Tree(arr) {
  const sortArrWithoutDuplicate = arr
    .sort((a, b) => a - b)
    .filter((el, indx, arr) => el !== arr[indx - 1]);

  const buildTree = (arr) => {
    const start = 0;
    const end = arr.length - 1;
    if (start > end) return null;

    const mid = Math.floor((start + end) / 2);
    const root = Node(arr[mid]);

    root.leftChild = buildTree(arr.slice(0, mid));
    root.rightChild = buildTree(arr.slice(mid + 1));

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

  const root = buildTree(sortArrWithoutDuplicate);
  prettyPrint(root);

  const includes = (value) => sortArrWithoutDuplicate.includes(value);

  return {
    includes,
  };
}

// const arr = [1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324];
const arr = [1, 5, 9, 14, 23, 27];
const tree = Tree(arr);
console.log(tree.includes(900));
