import React from "react";

export default function DropZone({ label, onDrop }) {
  const handleDragOver = (e) => e.preventDefault();
  const handleDrop = (e) => {
    e.preventDefault();
    const itemId = e.dataTransfer.getData("text/plain");
    onDrop(itemId);
  };

  return (
    <div className="dropzone" onDragOver={handleDragOver} onDrop={handleDrop}>
      <p>{label}</p>
    </div>
  );
}


