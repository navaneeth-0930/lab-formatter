import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Formatter from "./pages/Formatter";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/formatter" element={<Formatter />} />
      </Routes>
    </BrowserRouter>
  );
}
