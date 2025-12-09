import React, { useState, useEffect } from "react";
import "./index.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HomePage } from "./pages/HomePage";
import { ProfilePage } from "./pages/ProfilePage";
import { TaskPage } from "./pages/TaskPage";
import Header  from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import Sidebar from "./components/Sidebar/Sidebar";

const App: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark" | null>(null);

  // Charger le thème sauvegardé depuis localStorage au montage
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") as "light" | "dark" | null;
    setTheme(savedTheme || "light");
  }, []);

  // Lorsque theme change : ajouter/retirer la classe dark-mode et sauvegarder
  useEffect(() => {
    if (theme === "dark") {
      document.body.classList.add("dark-mode");
      localStorage.setItem("theme", "dark");
    } else if (theme === "light") {
      document.body.classList.remove("dark-mode");
      localStorage.setItem("theme", "light");
    }
  }, [theme]);

  // Gérer la classe open du sidebar via DOM
  useEffect(() => {
    const sidebar = document.getElementById("sidebar");
    const mainContent = document.getElementsByClassName("main-content")[0] as HTMLElement;
    
    if (sidebar) {
      if (open) {
        sidebar.classList.add("open");
      } else {
        sidebar.classList.remove("open");
      }
    }

    if (mainContent) {
      if (open) {
        mainContent.classList.add("open");
      } else {
        mainContent.classList.remove("open");
      }
    }
  }, [open]);

  const toggleSidebar = () => {
    setOpen(!open);
  };

  const closeSidebar = () => {
    setOpen(false);
  };

  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === "light" ? "dark" : "light");
  };

  return (
    <BrowserRouter>
      <div className="app">
        <Header toggleSidebar={toggleSidebar} theme={theme} toggleTheme={toggleTheme} />
        <Sidebar isOpen={false} />
        <div 
          className="main-content"
          onClick={closeSidebar}
        >
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/tasks" element={<TaskPage />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default App;
