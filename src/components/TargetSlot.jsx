// src/game/TargetSlot.jsx
import React from "react";

export default function TargetSlot({ slot, onDrop }) {
  const handleDragOver = (e) => {
    e.preventDefault(); // sallii dropin
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const itemId = e.dataTransfer.getData("text/plain");
    onDrop(itemId);
  };

  return (
    <div className="slot" onDragOver={handleDragOver} onDrop={handleDrop}>
      {slot.placed ? (
        <div className="placed">
          <img src={slot.placed.image} alt={slot.placed.label} />
        </div>
      ) : (
        <div className="placeholder">Tiputa tänne</div>
      )}
    </div>
  );
}
