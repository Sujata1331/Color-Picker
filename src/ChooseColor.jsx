import { useState } from "react";

export default function ChooseColor() {
  const [color, setColor] = useState("#3498db"); // default color

  return (
    <div style={{ textAlign: "center",marginBottom:"300px",marginLeft:"450px"}}>
      <h1>🎨 React Choose Color </h1>
    
      {}
      <input
        type="color"
        value={color}
        onChange={(e) => setColor(e.target.value)}
        style={{ width: "100px", height: "50px", border: "none", cursor: "pointer" }}
      />
      
      {}
      <p>Selected Color: <b>{color}</b></p>

      {}
      <div
        style={{
          width: "200px",
          height: "200px",
          backgroundColor: color,
          margin: "20px auto",
          borderRadius: "10px",
          border: "2px solid #333"
        }}
      />
    </div>
  );
}
