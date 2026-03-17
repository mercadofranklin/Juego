import React from 'react'
import './Header.css'

export default function Header() {
  return (
    <header className="hotel-header">
        <div className="logo">GAMER HUB</div>
            <nav>
            <a href="#hero">Inicio</a>
            <a href="#juegos">Juegos</a>
            <a href="#galeria">Galería</a>
            <a href="#noticias">Noticias</a>
            <a href="#contacto">Contacto</a>
        </nav>
    </header>
  )
}


