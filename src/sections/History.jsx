import React from 'react'
import { useState } from 'react';
import { juegosGaleria } from '../data/history';
import './historia.css'

export default function Gallery() {
    const [selected, setSelected] = useState(null);
  return (
    <section className="gallery-section" id='galeria'>
        <h2>Galería de Juegos</h2>
            <div className="mosaico">
                {juegosGaleria.map((juego) => (
                    <img 
                        key={juego.id}
                        src={juego.img}
                        alt={juego.titulo}
                        className="thumb"
                        onClick={() => setSelected(juego.img)}
                    />
                ))}
            </div>
            {selected && (
                <div className="lightbox" onClick={() => setSelected(null)}>
                    <img src={selected} alt="lightbox-img" />
                    <span className="close">&times;</span> 
                </div>
            )}
    </section>
  )
}