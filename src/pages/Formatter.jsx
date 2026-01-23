import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import ThemeToggle from "../components/ThemeToggle";

export default function Formatter() {
  const navigate = useNavigate();
  const name = localStorage.getItem("name");
  const roll = localStorage.getItem("roll");

  const [experiment, setExperiment] = useState("");
  const [program, setProgram] = useState("");
  const [output, setOutput] = useState("");

  const date = new Date().toLocaleDateString("en-GB");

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

------------ PROGRAM ------------
${program}

------------ OUTPUT -------------
${output}
`;

    const blob = new Blob([content], { type: "text/plain" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${experiment}.txt`;
    a.click();
  }

  return (
    <div className="
      min-h-screen p-8
      bg-gradient-to-br from-slate-100 via-slate-50 to-teal-100
      dark:from-slate-950 dark:via-slate-900 dark:to-teal-950
      text-slate-900 dark:text-white
    ">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="
          max-w-5xl mx-auto p-8 rounded-2xl shadow-2xl backdrop-blur-xl
          bg-white dark:bg-slate-900/80
        "
      >
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-teal-400">
            Lab Formatter
          </h1>
          <ThemeToggle />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <input readOnly value={name} className="p-3 rounded-lg bg-slate-100 dark:bg-slate-800" />
          <input readOnly value={roll} className="p-3 rounded-lg bg-slate-100 dark:bg-slate-800" />
          <input readOnly value={date} className="p-3 rounded-lg bg-slate-100 dark:bg-slate-800" />
        </div>

        <input
          placeholder="Experiment Name"
          value={experiment}
          onChange={(e) => setExperiment(e.target.value)}
          className="w-full p-3 mb-4 rounded-lg bg-slate-100 dark:bg-slate-800"
        />

        <textarea
          placeholder="PROGRAM"
          value={program}
          onChange={(e) => setProgram(e.target.value)}
          className="w-full h-40 p-3 mb-4 rounded-lg bg-slate-100 dark:bg-slate-800"
        />

        <textarea
          placeholder="OUTPUT"
          value={output}
          onChange={(e) => setOutput(e.target.value)}
          className="w-full h-40 p-3 mb-6 rounded-lg bg-slate-100 dark:bg-slate-800"
        />

        <div className="flex gap-4">
          <button
            onClick={generateTXT}
            className="flex-1 py-3 rounded-lg font-semibold bg-teal-600 text-white dark:bg-teal-400 dark:text-slate-900"
          >
            Generate TXT
          </button>
          <button
            onClick={() => {
              localStorage.clear();
              navigate("/");
            }}
            className="flex-1 py-3 rounded-lg bg-red-600 text-white"
          >
            Logout
          </button>
        </div>
      </motion.div>
    </div>
  );
}
