import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(
    localStorage.getItem("theme") !== "light"
  );

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.remove("light");
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      document.documentElement.classList.add("light");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  return (
    <button
      onClick={() => setIsDark(!isDark)}
      className="flex items-center w-20 h-10 rounded-full bg-slate-700 p-1"
      style={{
        justifyContent: isDark ? "flex-end" : "flex-start",
      }}
    >
      <motion.div
        layout
        transition={{
          type: "spring",
          bounce: 0.25,
          duration: 0.3,
        }}
        className="w-8 h-8 rounded-full bg-slate-900 flex items-center justify-center text-yellow-400"
      >
        {isDark ? <Moon size={18} /> : <Sun size={18} />}
      </motion.div>
    </button>
  );
}
