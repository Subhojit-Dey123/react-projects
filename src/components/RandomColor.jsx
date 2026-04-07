import React, { useState } from "react";

function RandomColor() {
  const [colorType, setColorType] = useState("hex");
  const [color, setColor] = useState("#000000");

  function handleCreateHexColor() {
    let hex = "0123456789ABCDEF";
    let hexColor = "#";
    for (let i = 0; i < 6; i++) {
      hexColor += hex[Math.floor(Math.random() * 16)];

    }
    setColor(hexColor);
  }
  function handleCreateRgbColor() {
    const r = Math.floor(Math.random()*256);
    const g = Math.floor(Math.random()*256);
    const b = Math.floor(Math.random()*256);
    setColor(`rgb(${r},${g},${b})`) 
  }
  function handleGenerateColor() {
    if(colorType === 'hex') {
        handleCreateHexColor();
    } else {
        handleCreateRgbColor();
    }
  }
  return (
     <div
      className="h-screen flex flex-col justify-center items-center"
      style={{ backgroundColor: color }}
    >
      <h1 className="text-4xl font-bold text-white mb-4">Random Color Generator</h1>
      <div className="flex gap-4">
        <button onClick={() => setColorType("hex")} className="px-4 py-2 bg-white text-black rounded">Create Hex Color</button>
        <button onClick={() => setColorType("rgb")} className="px-4 py-2 bg-white text-black rounded">Create RGB Color</button>
        <button onClick={ handleGenerateColor} className="px-4 py-2 bg-white text-black rounded">
          Generate Random Color
        </button>
      </div>
      <h2 className="text-white mt-6 text-3xl mb-4 font-semibold">{colorType === "hex"? "HEX Color": "RGB Color"}</h2>
      <p className="text-4xl text-white mb-4 font-semibold">{color}</p>
    </div>
  );
}

export default RandomColor;
