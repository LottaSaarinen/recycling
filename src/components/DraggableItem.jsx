import React from "react";

export default function DraggableItem({ id, icon, label, style }) {
  const handleDragStart = (e) => {
    e.dataTransfer.setData("text/plain", id);
  };

  return (
    <div
      className="draggable-item"
      draggable
      onDragStart={handleDragStart}
      style={style}
    >
      <span style={{ fontSize: "2.5rem" }}>{icon}</span>
      <p>{label}</p>
    </div>
  );
}

