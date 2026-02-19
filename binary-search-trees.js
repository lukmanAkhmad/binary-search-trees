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

  const includes = (value) => sortArrWithoutDuplicate.includes(value);

  const insert = (value) => {
    if (includes(value)) return;

    const temp = Node(value);

    if (root === null) return (root = temp);

    let curr = root;
    while (curr !== null) {
      if (value < curr.data && curr.leftChild !== null) {
        curr = curr.leftChild;
      } else if (value > curr.data && curr.rightChild !== null) {
        curr = curr.rightChild;
      } else {
        break;
      }
    }

    if (value < curr.data) {
      curr.leftChild = temp;
    } else {
      curr.rightChild = temp;
    }
  };

  return {
    root,
    prettyPrint,
    includes,
    insert,
  };
}

// const arr = [1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324];
const arr = [1, 5, 9, 14, 23, 27];
const tree = Tree(arr);
console.log(tree.includes(9));
console.log("print before insert: ");
tree.prettyPrint(tree.root);
tree.insert(11);
tree.insert(27);
console.log("print after insert: ");
tree.prettyPrint(tree.root);
