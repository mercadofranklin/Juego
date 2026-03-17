import React from 'react'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer" id='contacto'>
      <div className="footer-container">
        
        <div className="footer-col">
          <h3>Contacto</h3>
          <div className="footer-info-item">
            <span className="footer-icon"></span>
            <p>Cll Principal #123, Ciudad Gaming</p>
          </div>
          <div className="footer-info-item">
            <span className="footer-icon"></span>
            <p>info@gamerhub.com</p>
          </div>
          <div className="footer-info-item">
            <span className="footer-icon"></span>
            <p>+57 3142245442</p>
          </div>
          <div className="footer-info-item">
            <span className="footer-icon"></span>
            <p>Lun-Vie: 9am - 8pm | Sáb: 10am - 6pm</p>
          </div>
        </div>

        <div className="footer-col">
          <h3>Enlaces Rápidos</h3>
          <ul className="footer-links">
            <li><a href="#hero">Inicio</a></li>
            <li><a href="#juegos">Juegos</a></li>
            <li><a href="#galeria">Galería</a></li>
            <li><a href="#noticias">Noticias</a></li>
            <li><a href="#contacto">Contacto</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Newsletter</h3>
          <p>Suscríbete para recibir las últimas noticias y ofertas</p>
          <form className="newsletter-form">
            <input 
              type="email" 
              placeholder="Tu email" 
              className="newsletter-input"
            />
            <button type="submit" className="newsletter-btn">
              Suscribirse
            </button>
          </form>
          
          <div className="soporte">
            <h4>Soporte al Cliente</h4>
            <p>soporte@gamerhub.com</p>
            <p>+57 314 224 5442</p>
          </div>
        </div>

        <div className="footer-col">
          <h3>Redes Sociales</h3>
          <div className="social-links">
            <a href="https://www.facebook.com/?locale=es_LA" className="social-link">Facebook</a>
            <a href="https://twitter.com" className="social-link">Twitter</a>
            <a href="https://instagram.com" className="social-link">Instagram</a>
            <a href="https://twitch.tv" className="social-link">Twitch</a>
            <a href="https://discord.com" className="social-link">Discord</a>
          </div>
        </div>

      </div>
       <div className="footer-mapa">
        <h3>Nuestra Ubicación</h3>
        <div className="mapa-container">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m17!2m11!1m3!1d3915.880163620579!2d-73.39588!3d11.216723!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTHCsDEzJzAwLjIiTiA3M8KwMjMnNDUuMiJX!5e0!3m2!1ses!2smx!4v1710000000000"
            width="100%"
            height="300"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Ubicación Gamer Hub en Dibulla"
          ></iframe>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2024 Gamer Hub. Todos los derechos reservados. MAMAGUEVO</p>
      </div>
    </footer>
  )
}