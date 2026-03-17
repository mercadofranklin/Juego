import React from 'react'
import './Noticias.css'

export default function Noticias() {
  const noticias = [
    {
      id: 1,
      titulo: "Free Fire: Nuevo parche de balance",
      fecha: "15 Marzo 2026",
      categoria: "Actualización",
      imagen: "https://dl.dir.freefiremobile.com/common/web_event/official2.ff.garena.all/202412/d1723cfa17295738674bf2efed213c69.jpg",
      resumen: "Garena anuncia cambios en habilidades de personajes y nuevas armas para la temporada."
    },
    {
      id: 2,
      titulo: "Cyberpunk 2077 Expansión revelada",
      fecha: "14 Marzo 2026",
      categoria: "Noticia",
      imagen: "https://www.zonammorpg.com/wp-content/uploads/2022/09/cyberpunkphantomliberty-1620x800.jpg",
      resumen: "CD Projekt Red muestra el primer trailer de la nueva expansión."
    },
    {
      id: 3,
      titulo: "PES 2021: Actualización de plantillas",
      fecha: "13 Marzo 2026",
      categoria: "Actualización",
      imagen: "https://editemospes.com/2021/uploads/images/2024/05/image_750x500_6648ccf958694.jpg",
      resumen: "Konami actualiza las plantillas de todos los equipos."
    },
    {
      id: 4,
      titulo: "Minecraft: Nueva colaboración",
      fecha: "12 Marzo 2026",
      categoria: "Noticia",
      imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQi5bYgH_T4aYFVz84ETZAPkqeLVVgm9gludw&s",
      resumen: "Minecraft se une a Toy Story con nuevos skins y mapas."
    },
    {
      id: 5,
      titulo: "Fortnite: Evento en vivo",
      fecha: "11 Marzo 2026",
      categoria: "Eventos",
      imagen: "https://i.ytimg.com/vi/bcbfibjkpXw/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLDu0n9pLOCrK_IkjSAVyGFq1rXFeA",
      resumen: "Concierto de Marshmello dentro del juego este fin de semana."
    },
    {
      id: 6,
      titulo: "FIFA 21: Equipo de la temporada",
      fecha: "10 Marzo 2026",
      categoria: "Actualización",
      imagen: "https://areajugones.sport.es/wp-content/uploads/2021/01/equipo-toty-rendimiento-fifa-21.jpg.webp",
      resumen: "Nominados al Equipo de la Temporada de FIFA 21."
    }
  ];

  return (
    <section id="noticias" className="noticias-section">
      <div className="noticias-header">
        <h2>Noticias de Juegos</h2>
        <p>Lo último de tus títulos favoritos</p>
      </div>
      
      <div className="noticias-grid">
        {noticias.map((noticia) => (
          <div key={noticia.id} className="noticia-card">
            <img src={noticia.imagen} alt={noticia.titulo} />
            <div className="noticia-info">
              <span className="noticia-categoria">{noticia.categoria}</span>
              <span className="noticia-fecha">{noticia.fecha}</span>
              <h3>{noticia.titulo}</h3>
              <p>{noticia.resumen}</p>
              <button className="noticia-btn">Leer más</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
