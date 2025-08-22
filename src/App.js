import React, { useEffect, useRef, useState } from "react";
import QRCodeStyling from "qr-code-styling";
import { motion } from "framer-motion";


export default function App() {
  const [url, setUrl] = useState("https://example.com");
  const [color, setColor] = useState("#000000");
  const [bgColor, setBgColor] = useState("#ffffff");
  const [shape, setShape] = useState("dots");
  const qrRef = useRef(null);

  const qrCode = useRef(
    new QRCodeStyling({
      width: 280,
      height: 280,
      type: "svg",
      data: url,
      dotsOptions: {
        color: color,
        type: shape,
      },
      backgroundOptions: {
        color: bgColor,
      },
    })
  );

  // update when options change
  useEffect(() => {
    qrCode.current.update({
      data: url,
      dotsOptions: {
        color,
        type: shape,
      },
      backgroundOptions: {
        color: bgColor,
      },
    });
  }, [url, color, bgColor, shape]);

  // render qr on mount
  useEffect(() => {
    if (qrRef.current) {
      qrCode.current.append(qrRef.current);
    }
  }, []);

  const downloadQR = () => {
    qrCode.current.download({ name: "cool-qr", extension: "png" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black flex items-center justify-center p-6">
      <div className="w-full max-w-lg bg-gray-900/80 backdrop-blur-lg border border-gray-700 rounded-2xl shadow-2xl p-6 flex flex-col items-center gap-6">
        <motion.h1
          className="text-3xl font-bold text-white text-center"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
        >
          QR Generator
        </motion.h1>

        {/* Input */}
        <input
          type="text"
          placeholder="Enter URL..."
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-700 focus:ring-2 focus:ring-indigo-500 outline-none"
        />

        {/* QR Container */}
        <motion.div
          className="p-4 bg-white rounded-xl shadow-md"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 120 }}
          ref={qrRef}
        />

        {/* Controls */}
        <div className="grid grid-cols-2 gap-4 w-full">
          {/* Dot Color Picker */}
          <div className="flex flex-col gap-2">
            <label className="text-white text-sm">Dot Color</label>
            <div className="flex items-center gap-3">
              <button
                className="w-10 h-10 rounded-full border-2 border-gray-600 shadow-md"
                style={{ backgroundColor: color }}
                onClick={() => document.getElementById("dotColorInput").click()}
              />
              <span className="text-gray-300 text-sm">{color}</span>
            </div>
            <input
              id="dotColorInput"
              type="color"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              className="hidden"
            />
          </div>

          {/* Background Color Picker */}
          <div className="flex flex-col gap-2">
            <label className="text-white text-sm">Background</label>
            <div className="flex items-center gap-3">
              <button
                className="w-10 h-10 rounded-full border-2 border-gray-600 shadow-md"
                style={{ backgroundColor: bgColor }}
                onClick={() =>
                  document.getElementById("bgColorInput").click()
                }
              />
              <span className="text-gray-300 text-sm">{bgColor}</span>
            </div>
            <input
              id="bgColorInput"
              type="color"
              value={bgColor}
              onChange={(e) => setBgColor(e.target.value)}
              className="hidden"
            />
          </div>

          {/* Shape Selector */}
          <div className="flex flex-col gap-2 col-span-2">
            <label className="text-white text-sm">Shape</label>
            <select
              value={shape}
              onChange={(e) => setShape(e.target.value)}
              className="w-full p-2 rounded bg-gray-800 text-white border border-gray-700"
            >
              <option value="dots">Dots</option>
              <option value="rounded">Rounded</option>
              <option value="classy">Classy</option>
              <option value="classy-rounded">Classy Rounded</option>
              <option value="square">Square</option>
              <option value="extra-rounded">Extra Rounded</option>
            </select>
          </div>
        </div>

        {/* Download */}
        <button
          onClick={downloadQR}
          className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-medium transition"
        >
          Download QR
        </button>
      </div>
    </div>
  );
}
