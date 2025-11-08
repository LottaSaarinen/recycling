// src/game/Card.jsx
import React from "react";

export default function Card({ item }) {
  const onDragStart = (e) => {
    e.dataTransfer.setData("text/plain", item.id);
    e.dataTransfer.effectAllowed = "move";
  };

  return (
    <div
      className="card"
      draggable
      onDragStart={onDragStart}
      role="button"
      aria-grabbed="false"
    >
      <img src={item.image} alt={item.label} />
      <div className="label">{item.label}</div>
    </div>
  );
}
