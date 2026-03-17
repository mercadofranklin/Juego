import React from "react";
import "./hero.css";

export default function Hero() {
  const scrollToMenu = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="hero" id="hero">
      <div className="xx">
      <div className="hero-content">
        <h1>Gamer Hub</h1>
        <h3 className="ff">Sumérgete en el universo gaming con los mejores títulos, noticias y comunidad</h3>
        <br/>
        <button className="hero-btn" onClick={() => scrollToMenu("juegos")}>
          Explorar Juegos
        </button>
      </div>
      </div>
    </section>
  );
}




