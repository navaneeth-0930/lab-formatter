import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import ThemeToggle from "../components/ThemeToggle";

export default function Formatter() {
  const navigate = useNavigate();

  const [experiment, setExperiment] = useState("");
  const [program, setProgram] = useState("");
  const [output, setOutput] = useState("");

  const name = localStorage.getItem("name");
  const roll = localStorage.getItem("roll");

  const date = new Date().toLocaleDateString("en-GB");

  useEffect(() => {
    if (!name || !roll) navigate("/");
  }, []);

  function generateTXT() {
    if (!experiment || !program || !output) {
      alert("Fill all fields");
      return;
    }

    const content = `
NAME       : ${name}
ROLL NO    : ${roll}
DATE       : ${date}
EXPERIMENT : ${experiment}

---------------- PROGRAM ----------------
${program}

---------------- OUTPUT -----------------
${output}
`;

    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = `${experiment}.txt`;
    a.click();

    URL.revokeObjectURL(url);
  }

  function logout() {
    localStorage.clear();
    navigate("/");
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-teal-950 p-8 text-white dark:text-white light:text-black">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto max-w-5xl rounded-2xl bg-slate-900/80 backdrop-blur-xl p-8 shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-teal-400">
            Lab Formatter
          </h1>
          <ThemeToggle />
        </div>

        {/* Info */}
        <div className="mb-6 grid grid-cols-1 md:grid-cols-4 gap-4">
          <input readOnly value={name} className="rounded-lg bg-slate-800 p-3" />
          <input readOnly value={roll} className="rounded-lg bg-slate-800 p-3" />
          <input readOnly value={date} className="rounded-lg bg-slate-800 p-3" />
        </div>

        <input
          value={experiment}
          onChange={(e) => setExperiment(e.target.value)}
          placeholder="Experiment Name"
          className="mb-4 w-full rounded-lg bg-slate-800 p-3"
        />

        <textarea
          value={program}
          onChange={(e) => setProgram(e.target.value)}
          placeholder="PROGRAM"
          className="mb-4 h-40 w-full rounded-lg bg-slate-800 p-3"
        />

        <textarea
          value={output}
          onChange={(e) => setOutput(e.target.value)}
          placeholder="OUTPUT"
          className="mb-6 h-40 w-full rounded-lg bg-slate-800 p-3"
        />

        <div className="flex gap-4">
          <button
            onClick={generateTXT}
            className="flex-1 rounded-lg bg-teal-400 py-3 font-semibold text-slate-900 hover:bg-teal-300"
          >
            Generate TXT
          </button>

          <button
            onClick={logout}
            className="flex-1 rounded-lg bg-red-500 py-3 font-semibold hover:bg-red-400"
          >
            Logout
          </button>
        </div>
      </motion.div>
    </div>
  );
}
