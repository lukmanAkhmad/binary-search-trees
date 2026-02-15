function Node(leftChildValue = null, rightChildrenValue = null) {
  let leftChild = leftChildValue;
  let rightChild = rightChildrenValue;

  return {
    leftChild,
    rightChild,
  };
}

function Tree(arr) {
  const root = buildTree();

  return {
    root,
  };
}
