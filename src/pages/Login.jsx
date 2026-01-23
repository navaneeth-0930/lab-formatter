import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import DecryptedText from "../components/DecryptedText";

export default function Login() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [roll, setRoll] = useState("");
  useEffect(() => {
    document.title = "C Output Converter - Lab Formatter | VJCET";

    const metaDescription = document.querySelector(
      'meta[name="description"]'
    );
    if(metaDescription) {
      metaDescription.setAttribute(
        "content",
        "Lab Formatter is a free C output Converter For VJCET student to generate clean and formatted C program outputs for lab records."
      );
    }
  }, []);

  function handleLogin() {
    if (!name || !roll) {
      alert("Fill all fields");
      return;
    }
    localStorage.setItem("name", name);
    localStorage.setItem("roll", roll);
    navigate("/formatter");
  }

  return (
    <div className="
      min-h-screen flex items-center justify-center
      bg-gradient-to-br from-slate-100 via-slate-50 to-teal-100
      dark:from-slate-950 dark:via-slate-900 dark:to-teal-950
    ">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="
          w-full max-w-md p-10 rounded-2xl shadow-2xl backdrop-blur-xl
          bg-white dark:bg-slate-900/80
        "
      >
        <h1 className="text-center text-4xl font-extrabold tracking-widest text-teal-400 mb-10">
          <DecryptedText text="LAB FORMATTER" />
        </h1>

        <div className="space-y-4">
          <input
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-3 rounded-lg bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-white"
          />
          <input
            placeholder="Roll No"
            value={roll}
            onChange={(e) => setRoll(e.target.value)}
            className="w-full p-3 rounded-lg bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-white"
          />
        </div>

        <button
          onClick={handleLogin}
          className="mt-8 w-full py-3 rounded-lg font-semibold bg-teal-600 text-white dark:bg-teal-400 dark:text-slate-900"
        >
          Login
        </button>
      </motion.div>
    </div>
  );
}
