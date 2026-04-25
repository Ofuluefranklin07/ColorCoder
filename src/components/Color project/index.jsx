import { useState } from "react";
import { motion } from "framer-motion";
import "./style.css";

const cardMotion = {
  hidden: { opacity: 0, y: 20, scale: 0.98 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease: "easeOut" } },
};

const buttonMotion = {
  rest: { scale: 1 },
  hover: { scale: 1.03, y: -2, transition: { duration: 0.2, ease: "easeOut" } },
  tap: { scale: 0.96, transition: { duration: 0.1 } },
};

export default function ColorProject() {
  const [hexMode, setHexMode] = useState(true);
  const [randomColor, setRandomColor] = useState("");
  const displayColor = randomColor || "#0b1220";

  function hexColorMode() {
    const hexCharacters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
      color += hexCharacters[Math.floor(Math.random() * 16)];
    }
    setRandomColor(color);
  }

  function rgbColorMode() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    setRandomColor(`rgb(${r}, ${g}, ${b})`);
  }

  function generateColor() {
    if (hexMode) {
      hexColorMode();
    } else {
      rgbColorMode();
    }
  }

  return (
    <motion.div
      className="color-app"
      animate={{ backgroundColor: displayColor }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <motion.div
        className="color-splash"
        animate={{ backgroundColor: displayColor, opacity: randomColor ? 0.18 : 0.05, scale: randomColor ? 1 : 0.9 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      />
      <motion.div
        className="color-card"
        initial="hidden"
        animate="visible"
        variants={cardMotion}
      >
        <motion.h1
          className="color-title"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Color Generator
        </motion.h1>

        <motion.div
          className="mode-buttons"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <motion.button
            className={`mode-btn ${hexMode ? "active" : ""}`}
            onClick={() => setHexMode(true)}
            variants={buttonMotion}
            initial="rest"
            whileHover="hover"
            whileTap="tap"
          >
            HEX
          </motion.button>
          <motion.button
            className={`mode-btn ${!hexMode ? "active" : ""}`}
            onClick={() => setHexMode(false)}
            variants={buttonMotion}
            initial="rest"
            whileHover="hover"
            whileTap="tap"
          >
            RGB
          </motion.button>
        </motion.div>

        <motion.button
          className="generate-btn"
          onClick={generateColor}
          variants={buttonMotion}
          initial="rest"
          whileHover="hover"
          whileTap="tap"
        >
          Generate Color
        </motion.button>

        <motion.div
          className="color-display"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <span className="color-label">{hexMode ? "Hex Value" : "RGB Value"}</span>
          <div className="color-swatch" style={{ backgroundColor: randomColor || "rgba(255,255,255,0.05)" }}>
            <span className="color-swatch-text">
              {randomColor || "click generate..."}
            </span>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
