import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function DecryptedText({
  text,
  speed = 90,          // ⏱️ slower = smoother
  className = "",
}) {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";
  const [display, setDisplay] = useState("");

  useEffect(() => {
    let iteration = 0;

    const interval = setInterval(() => {
      setDisplay(
        text
          .split("")
          .map((char, index) =>
            index < iteration
              ? char
              : chars[Math.floor(Math.random() * chars.length)]
          )
          .join("")
      );

      iteration++;

      if (iteration > text.length) {
        clearInterval(interval);
        setDisplay(text);
      }
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed]);

  return (
    <motion.span
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={className}
    >
      {display}
    </motion.span>
  );
}
