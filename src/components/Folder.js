import { useState } from "react";
import { getFileIcon } from "../helpers/helpers";

const Folder = ({ explorer, addNewNode, deleteNode }) => {
  const [expanded, setExpanded] = useState(false);
  const [showInput, setShowInput] = useState({
    visible: false,
    isFolder: null,
  });

  const onAdd = (e, isFolder) => {
    e.stopPropagation();
    setExpanded(true);
    setShowInput({ visible: true, isFolder });
  };

  const onKeyDown = (e) => {
    if (e.keyCode === 13 && e.target.value) {
      setShowInput({ ...showInput, visible: false });
      addNewNode(explorer.id, e.target.value, showInput.isFolder);
    }
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    deleteNode(explorer.id);
  };

  return (
    <div style={{ marginTop: 5 }}>
      <div style={{ cursor: "pointer" }}>
        <div onClick={() => setExpanded(!expanded)}>
          <span>
            {explorer.isFolder
              ? expanded
                ? "📂"
                : "📁"
              : getFileIcon(explorer.name)}
            {explorer.name}
          </span>
          {explorer.isFolder && (
            <div>
              <button
                onClick={(e) => onAdd(e, true)}
                className="folder"
                title="Add New Folder"
              >
                ➕📁
              </button>
              <button
                onClick={(e) => onAdd(e, false)}
                className="file"
                title="Add New File"
              >
                ➕📃
              </button>
            </div>
          )}
          <button
            className="bin"
            title={`Delete ${explorer.isFolder ? "Folder" : "File"}`}
            onClick={(e) => handleDelete(e)}
          >
            🗑️
          </button>
        </div>
        {showInput.visible && (
          <div style={{ paddingLeft: 10 }}>
            <span>{showInput.isFolder ? "📁" : "📃"}</span>
            <input
              autoFocus
              type="text"
              onBlur={() => setShowInput({ ...showInput, visible: false })}
              onKeyDown={onKeyDown}
            />
          </div>
        )}
        <div
          style={{
            display: expanded ? "block" : "none",
            paddingLeft: 10,
          }}
        >
          {explorer.items?.map((item) => (
            <Folder
              key={item.id}
              explorer={item}
              addNewNode={addNewNode}
              deleteNode={deleteNode}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Folder;
