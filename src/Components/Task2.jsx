
//Color Changer task

import React, { useState } from "react";

function ColorChanger() {
  const [color, setColor] = useState("");

  return (
    <div style={{ padding: "20px" }}>
      <h2>Color Changer</h2>

      
      <div
        style={{
          width: "200px",
          height: "200px",
          marginTop: "20px",
          backgroundColor: color,
          border: "2px solid black",
        }}
      ></div>

      <p>Selected Color: {color}</p>

      <button onClick={()=>setColor("aqua")}>Paint</button>
    </div>
  );
}

export default ColorChanger;
