import GameCard from "../components/GameCard";
import { juegos } from "../data/menu";
import './menu.css'

export default function Menu() {
  return (
    <section id="juegos" className="menu-section">
      <div className="menu-header">
        <h2>Nuestros Juegos Destacados</h2>
        <p>Explora la mejor selección de títulos para todas las plataformas</p>
      </div>
      
      <div className="juegos-grid">
        {juegos.map((juego) => (
          <GameCard 
            key={juego.id}
            img={juego.img}
            title={juego.title}
            category={juego.category}
            price={juego.price}
            rating={juego.rating}
            description={juego.description}
          />
        ))}
      </div>
    </section>
  );
}