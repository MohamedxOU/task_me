import React from "react";
import "./Header.css";

interface AppProps {
  toggleSidebar: () => void;
  theme: "light" | "dark" | null;
  toggleTheme: () => void;
}

const Header: React.FC<AppProps> = ({ toggleSidebar, theme, toggleTheme }) => {
  const getThemeButtonText = () => {
    if (theme === "dark") {
      return "☀️ Mode Clair";
    }
    return "🌙 Mode Sombre";
  };

  return (
    <header className="header">
      <button id="open-sidebar" className="sidebar-toggle" onClick={toggleSidebar}>
        ☰
      </button>
      <div className="header-title">
        <h1>Taskme</h1>
        <p>Gérez et affectez des tâches facilement.</p>
      </div>
      <button id="theme-toggle" className="theme-btn" onClick={toggleTheme}>
        {getThemeButtonText()}
      </button>
    </header>
  );
};

export default Header;
