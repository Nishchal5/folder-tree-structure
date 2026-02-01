export const sortItems = (items) => {
  return [...items].sort((a, b) => {
    // 1. Sort by Folder vs File: Folders (isFolder: true) come first
    if (a.isFolder && !b.isFolder) return -1;
    if (!a.isFolder && b.isFolder) return 1;

    // 2. Both are same type: Sort alphabetically (case-insensitive)
    return a.name.toLowerCase().localeCompare(b.name.toLowerCase());
  });
};

export const getFileIcon = (fileName) => {
  const extension = fileName.split(".").pop().toLowerCase();

  const icons = {
    js: "🟨",
    jsx: "⚛️",
    ts: "🟦",
    tsx: "⚛️",
    css: "🎨",
    html: "🌐",
    json: "⚙️",
    md: "📝",
    png: "🖼️",
    jpg: "🖼️",
    svg: "📐",
  };

  return icons[extension] || "📄"; // Default icon if extension not found
};
