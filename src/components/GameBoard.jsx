import React, { useState, useEffect } from "react";
import DraggableItem from "./DraggableItem";
import DropZone from "./DropZone";
import "./game.css";

// Lista tuotteista (hymiöillä)
const items = [
  { id: "lemon", label: "Sitruuna", icon: "🍋", type: "bio" },
  { id: "banana", label: "Banaani", icon: "🍌", type: "bio" },
  { id: "apple", label: "Omena", icon: "🍎", type: "bio" },
  { id: "can", label: "Tölkki", icon: "🥫", type: "metal" },
  { id: "bottle", label: "Pullo", icon: "🍾", type: "glass" },
  { id: "newspaper", label: "Sanomalehti", icon: "📰", type: "paper" },
  { id: "plastic_bag", label: "Muovipussi", icon: "🛍️", type: "plastic" },
  { id: "battery", label: "Paristo", icon: "🔋", type: "electronics" },
  { id: "egg", label: "Muna", icon: "🥚", type: "bio" },
  { id: "juice", label: "Mehupullo", icon: "🧃", type: "glass" },
];

const bins = [
  { id: "bio-bin", label: "Biojäte", type: "bio" },
  { id: "metal-bin", label: "Metalli", type: "metal" },
  { id: "glass-bin", label: "Lasi", type: "glass" },
  { id: "paper-bin", label: "Paperi", type: "paper" },
  { id: "plastic-bin", label: "Muovi", type: "plastic" },
  { id: "electronics-bin", label: "Elektroniikka", type: "electronics" },
];

export default function GameBoard() {
  const [placedItems, setPlacedItems] = useState([]);
  const [score, setScore] = useState(0);

  // Satunnaiset sijainnit jokaiselle tuotteelle
  const generatePositions = (items) => {
    return items.map(item => ({
      ...item,
      x: Math.floor(Math.random() * 70) + 15, // % vasemmalta
      y: Math.floor(Math.random() * 60) + 20, // % ylhäältä
    }));
  };

  const [floatingItems, setFloatingItems] = useState(generatePositions(items));

  const handleDrop = (itemId, binType) => {
    const item = floatingItems.find(i => i.id === itemId);
    if (!item) return;

    if (item.type === binType) {
      setScore(prev => prev + 1);
      setPlacedItems(prev => [...prev, item.id]);
      setFloatingItems(prev => prev.filter(i => i.id !== itemId));
    } else {
      alert(`Väärä paikka! ${item.label} ei kuulu tähän astiaan ❌`);
    }
  };

  return (
    <div className="gameboard">
      <h2>Kierrätys-peli 🎨♻️</h2>
      <p>Pisteet: {score}</p>

      <div className="game-area">
        {/* Sivun astiat */}
        <div className="bins">
          {bins.map(bin => (
            <DropZone
              key={bin.id}
              label={bin.label}
              onDrop={(itemId) => handleDrop(itemId, bin.type)}
            />
          ))}
        </div>

        {/* Satunnaisesti leijailevat tuotteet */}
        <div className="floating-items">
          {floatingItems.map(item => (
            <DraggableItem
              key={item.id}
              id={item.id}
              icon={item.icon}
              label={item.label}
              style={{ top: `${item.y}%`, left: `${item.x}%`, position: "absolute" }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
