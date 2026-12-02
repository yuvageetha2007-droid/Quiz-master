import { useState } from "react";
import { FaBrain, FaHome, FaHistory, FaMoon, FaSun, FaVolumeUp, FaVolumeMute, FaBars, FaTimes } from "react-icons/fa";

export default function Navbar({ page, onNavigate, theme, onToggleTheme, sound, onToggleSound }) {
  const [open, setOpen] = useState(false);

  const go = (target) => {
    setOpen(false);
    onNavigate(target);
  };

  return (
    <header className="navbar">
      <button className="brand" onClick={() => go("home")}>
        <FaBrain /> Quiz Master
      </button>

      <nav className={`nav-links ${open ? "open" : ""}`}>
        <button className={page === "home" ? "active" : ""} onClick={() => go("home")}>
          <FaHome /> Home
        </button>
        <button className={page === "history" ? "active" : ""} onClick={() => go("history")}>
          <FaHistory /> History
        </button>
        <button onClick={onToggleSound} aria-label="Toggle sound">
          {sound ? <FaVolumeUp /> : <FaVolumeMute />} Sound {sound ? "On" : "Off"}
        </button>
        <button onClick={onToggleTheme} aria-label="Toggle theme">
          {theme === "light" ? <FaMoon /> : <FaSun />} {theme === "light" ? "Dark" : "Light"}
        </button>
      </nav>

      <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Toggle menu">
        {open ? <FaTimes /> : <FaBars />}
      </button>
    </header>
  );
}
