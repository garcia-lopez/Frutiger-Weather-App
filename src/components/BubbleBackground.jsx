import React from "react";
import "../styles/BubbleBackground.css"; // Aquí pondremos los estilos de las burbujas

export default function BubbleBackground() {
  const bubbleClasses = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k"];

  return (
    <div className="frutiger-bubble-container">
      {bubbleClasses.map((letter) => (
        <span key={letter} className={`bub ${letter}`}></span>
      ))}
    </div>
  );
}