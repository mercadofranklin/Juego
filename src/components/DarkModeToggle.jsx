import React from 'react'
import { useState } from "react";
import './DarkModeToggle.css'

export default function DarkModeToggle({ children }) {
    const [isDark, setIsDark] = useState(true); 
    const toggleTheme = () => {
        setIsDark(!isDark);
        document.body.classList.toggle('light-mode', !isDark);
    };

    return (
        <button 
            className={`theme-toggle ${isDark ? 'dark' : 'light'}`}
            onClick={toggleTheme}
            aria-label="Cambiar modo oscuro/claro"
        >
            <span className="toggle-icon">
                {isDark ? '' : ''}
            </span>
            <span className="toggle-text">
                {isDark ? 'Modo Claro' : 'Modo Oscuro'}
            </span>
        </button>
    );
}