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

  let root = buildTree(sortArrWithoutDuplicate);
  prettyPrint(root);

  const includes = (value) => {
    let curr = root;

    while (curr !== null) {
      if (value < curr.data) {
        curr = curr.leftChild;
      } else if (value > curr.data) {
        curr = curr.rightChild;
      } else if (curr.leftChild === null && curr.rightChild === null) {
        break;
      } else {
        break;
      }
    }

    if (curr === null) return false;

    if (curr.data === value) return true;
  };

  const insert = (value) => {
    if (includes(value)) return;

    const temp = Node(value);

    if (root === null) {
      root = temp;
    }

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
    } else if (value > curr.data) {
      curr.rightChild = temp;
    }

    prettyPrint(root);
  };

  const deleteItem = (value) => {
    if (!includes(value)) return;

    if (root === null) return;

    let parent = null;
    let curr = root;

    while (curr !== null && curr.data !== value) {
      parent = curr;
      if (value < curr.data) {
        curr = parent.leftChild;
      } else if (value > curr.data) {
        curr = parent.rightChild;
      }
    }

    if (curr.leftChild === null && curr.rightChild === null) {
      if (parent === null) {
        root = null;
        prettyPrint(root);
        return;
      } else if (value < parent.data) {
        parent.leftChild = null;
        prettyPrint(root);
        return;
      } else if (value > parent.data) {
        parent.rightChild = null;
        prettyPrint(root);
        return;
      }
    }

    if (curr.leftChild === null || curr.rightChild === null) {
      let child = null;

      curr.leftChild === null
        ? (child = curr.rightChild)
        : (child = curr.leftChild);

      if (parent === null) {
        root = curr.rightChild;
        prettyPrint(root);
        return;
      }

      if (value < parent.data) parent.leftChild = child;

      if (value > parent.data) parent.rightChild = child;

      prettyPrint(root);
      return;
    }

    if (curr.leftChild !== null && curr.rightChild !== null) {
      let succParent = curr;
      let succ = succParent.rightChild;

      while (succ.leftChild !== null) {
        succParent = succ;
        succ = succ.leftChild;
      }

      curr.data = succ.data;
      succParent.leftChild = succ.rightChild;
      prettyPrint(root);
      return;
    }
  };

  const levelOrderForEach = (callback) => {
    if (typeof callback !== "function") {
      throw new Error("Callback is required");
    }

    if (root === null) return;

    const queue = [];

    queue.push(root);

    while (queue.length !== 0) {
      const curr = queue.shift();

      callback(curr.data);

      if (curr.leftChild !== null) queue.push(curr.leftChild);

      if (curr.rightChild !== null) queue.push(curr.rightChild);
    }

    // delete this console result
    // console.log(result);
  };

  const inOrderForEach = (callback) => {
    if (typeof callback !== "function") {
      throw new Error("Callback is required");
    }

    function inOrder(root) {
      if (root === null) return;

      inOrder(root.leftChild);
      callback(root.data);
      inOrder(root.rightChild);
    }

    inOrder(root);
  };

  const preOrderForEach = (callback) => {
    if (typeof callback !== "function") {
      throw new Error("Callback is required");
    }

    function preOrder(root) {
      if (root === null) return;

      callback(root.data);
      preOrder(root.leftChild);
      preOrder(root.rightChild);
    }

    preOrder(root);
  };

  const postOrderForEach = (callback) => {
    if (typeof callback !== "function") {
      throw new Error("Callback is required");
    }

    function postOrder(root) {
      if (root === null) return;

      postOrder(root.leftChild);
      postOrder(root.rightChild);
      callback(root.data);
    }

    postOrder(root);
  };

  const height = (value) => {
    if (!includes(value)) return undefined;

    let curr = root;

    while (curr !== null && curr.data !== value) {
      if (value < curr.data) {
        curr = curr.leftChild;
      } else if (value > curr.data) {
        curr = curr.rightChild;
      }
    }

    const valueAsNode = curr;

    function getHeightFromValue(root) {
      if (root === null) return -1;

      const leftHeight = getHeightFromValue(root.leftChild);
      const rightHeight = getHeightFromValue(root.rightChild);

      return Math.max(leftHeight, rightHeight) + 1;
    }

    return getHeightFromValue(valueAsNode);
  };

  const depth = (value) => {
    if (!includes(value)) return undefined;

    let sum = 0;
    let curr = root;

    while (curr !== null && curr.data !== value) {
      sum++;

      if (value < curr.data) {
        curr = curr.leftChild;
      } else if (value > curr.data) {
        curr = curr.rightChild;
      }
    }

    return sum;
  };

  const isBalanced = () => {
    let balanced = true;

    let depthOfNode = 0;

    const heightOfLeftChild = (node) => {
      let lC = node.leftChild;

      if (lC === null) return 0;

      const lCResult = height(lC.data);

      return lCResult;
    };

    const heightOfRightChild = (node) => {
      let rC = node.rightChild;

      if (rC === null) return 0;

      const rCResult = height(rC.data);

      return rCResult;
    };

    function postOrder(root) {
      if (root === null) return;

      postOrder(root.leftChild);
      postOrder(root.rightChild);

      let hLC = heightOfLeftChild(root);
      let hRC = heightOfRightChild(root);

      depthOfNode = hLC - hRC;

      if (depthOfNode < -1 || depthOfNode > 1) balanced = false;
    }

    postOrder(root);

    console.log(balanced);
    if (balanced === false) return false;
    return balanced;
  };

  return {
    includes,
    insert,
    deleteItem,
    levelOrderForEach,
    inOrderForEach,
    preOrderForEach,
    postOrderForEach,
    height,
    depth,
    isBalanced,
  };
}

const prettyPrint = (node, prefix = "", isLeft = true) => {
  if (node === null || node === undefined) {
    return;
  }

  prettyPrint(node.rightChild, `${prefix}${isLeft ? "│   " : "    "}`, false);
  console.log(`${prefix}${isLeft ? "└── " : "┌── "}${node.data}`);
  prettyPrint(node.leftChild, `${prefix}${isLeft ? "    " : "│   "}`, true);
};

// const arr = [1, 7, 4, 23, 2, 3];
const arr = [];
const tree = Tree(arr);
// tree.insert(3);
// tree.insert(2);
// tree.insert(1);
// tree.insert(6);
// tree.insert(4);
// tree.insert(5);
// tree.insert(7);

tree.insert(60);
tree.insert(40);
tree.insert(70);
tree.insert(30);
tree.insert(50);
tree.insert(49);
tree.insert(48);
tree.insert(47);

// console.log(tree.height(2));
// console.log(tree.depth(4));
console.log(tree.isBalanced());

