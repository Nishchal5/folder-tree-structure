import { sortItems } from "../helpers/helpers";

export const useTraverseTree = () => {
  //Insert a new Node
  const insertNode = (tree, folderId, name, isFolder) => {
    if (tree.id === folderId && tree.isFolder) {
      tree.items.unshift({
        id: new Date().getTime(),
        name,
        isFolder,
        items: [],
      });
      tree.items = sortItems(tree.items);
      return tree;
    }
    let latestNode = tree.items?.map((obj) =>
      insertNode(obj, folderId, name, isFolder),
    );

    return { ...tree, items: latestNode };
  };

  const deleteNode = (tree, id) => {
    if (!tree.items) return tree;
    const filterItems = tree.items?.filter((obj) => obj.id !== id);
    if (tree.items?.length != filterItems.length) {
      return { ...tree, items: filterItems };
    }
    const nestedItems = tree.items?.map((obj) => deleteNode(obj, id));
    return { ...tree, items: nestedItems };
  };

  return { insertNode, deleteNode };
};
