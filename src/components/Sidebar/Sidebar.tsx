import React from "react";
import { Link } from "react-router-dom";
import './Sidebar.css';

interface SidebarProps {
    isOpen: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen }) => {
    return (
        <aside id="sidebar" className={`sidebar ${isOpen ? 'open' : ''}`}>
            <h2>Taskme</h2>
            <ul>
                <li><Link to="/">Accueil</Link></li>
                <li><Link to="/profile">Profil</Link></li>
                <li><Link to="/tasks">Tâches</Link></li>
            </ul>
        </aside>
    );
};

export default Sidebar;