import { useState } from "react";
import { useNavigate } from "react-router-dom";
import DecryptedText from "../components/DecryptedText";
import { motion } from "framer-motion";


export default function Login() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [roll, setRoll] = useState("");

  function handleLogin() {
    if (!name || !roll ) {
      alert("Please fill all fields");
      return;
    }

    localStorage.setItem("name", name);
    localStorage.setItem("roll", roll);

    navigate("/formatter");
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-teal-950">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md rounded-2xl bg-slate-900/80 backdrop-blur-xl shadow-2xl p-10"
      >
        <h1 className="text-center text-4xl font-extrabold tracking-widest text-teal-400 mb-10">
          <DecryptedText text="LAB FORMATER" />
        </h1>

        <div className="space-y-4">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Name"
            className="w-full rounded-lg bg-slate-800 px-4 py-3 text-white"
          />
          <input
            value={roll}
            onChange={(e) => setRoll(e.target.value)}
            placeholder="Roll No"
            className="w-full rounded-lg bg-slate-800 px-4 py-3 text-white"
          />
        </div>

        <button
          onClick={handleLogin}
          className="mt-8 w-full rounded-lg bg-teal-400 py-3 font-semibold text-slate-900 hover:bg-teal-300"
        >
          Login
        </button>
      </motion.div>
    </div>
  );
}
