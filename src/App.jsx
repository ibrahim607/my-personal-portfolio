import { Routes, Route } from "react-router-dom";
import "./index.css";

import NavbarDefault from "./components/NavBar";
import FinisherHeaderBackground from "./components/FinisherHeaderBackground";
import CustomFooter from "./components/CustomFooter";

import Home from "./pages/Home";
import AboutMe from "./pages/AboutMe";
import Projects from "./pages/Projects";
import ContactMe from "./pages/ContactMe";

export default function App() {
  return (
    // 1️⃣ full‑height flex column
    <div className="min-h-screen flex flex-col">
      <NavbarDefault />
      <FinisherHeaderBackground />

      {/* 2️⃣ main grows to push footer down */}
      <main className="flex-grow">
        <Routes>
          <Route path="" element={<Home/>} />
          <Route path="/about" element={<AboutMe />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<ContactMe />} />
        </Routes>
      </main>

      {/* 3️⃣ footer is now naturally at the bottom */}
      <footer className="bg-transparent text-white py-4">
        <CustomFooter />
      </footer>
    </div>
  );
}
