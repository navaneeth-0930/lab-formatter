import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(
    localStorage.getItem("theme") === "dark"
  );

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  return (
    <button
      onClick={() => setIsDark(!isDark)}
      className="flex w-20 h-10 rounded-full bg-slate-300 dark:bg-slate-700 p-1"
      style={{ justifyContent: isDark ? "flex-end" : "flex-start" }}
    >
      <motion.div
        layout
        transition={{ type: "spring", bounce: 0.3, duration: 0.35 }}
        className="w-8 h-8 rounded-full bg-white dark:bg-slate-900 flex items-center justify-center"
      >
        {isDark ? (
          <Moon size={18} className="text-indigo-300" />
        ) : (
          <Sun size={18} className="text-yellow-500" />
        )}
      </motion.div>
    </button>
  );
}
