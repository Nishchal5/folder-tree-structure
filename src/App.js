import { useEffect, useState } from "react";
import "./App.css";
import Folder from "./components/Folder";
import { useTraverseTree } from "./customHooks/use-traverse-tree";
import { explorerData } from "./mockData/explorerData";

function App() {
  const { insertNode, deleteNode } = useTraverseTree();

  const [treeData, setTreeData] = useState(explorerData);

  const addNewNode = (folderId, newItemName, isFolder) => {
    const finalTree = insertNode(treeData, folderId, newItemName, isFolder);
    setTreeData({ ...finalTree });
  };
  const onDeleteClick = (id) => {
    if (id === explorerData.id) {
      setTreeData(null);
      return;
    }
    const updatedTree = deleteNode(treeData, id);
    setTreeData({ ...updatedTree });
  };

  return (
    <>
      <h2>File Explorer</h2>
      {treeData ? (
        <Folder
          explorer={treeData}
          addNewNode={addNewNode}
          deleteNode={onDeleteClick}
        />
      ) : (
        <div className="empty-state">
          <p>No files found.</p>
          <button onClick={() => setTreeData(explorerData)}>
            Restore Root
          </button>
        </div>
      )}
    </>
  );
}

export default App;
