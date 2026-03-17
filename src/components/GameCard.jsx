import React from 'react'
import './gamecard.css'


export default function GameCard({img, title, category, price, rating, description}) {

  return (
    <article className='game-card'>
      <div className='card-image-container'>
        <img src={img} alt={title} />
        <span className='card-rating'>{rating}</span>
      </div>
      
      <div className='game-info'>
        <h3>{title}</h3>
        <p className='game-category'>{category}</p>
        <p className='game-price'>${price} <span>USD</span></p>
        <p className='game-description'>{description}</p>
        
        <div className='card-buttons'>
          <button className='btn-buy'>Comprar</button>
          <button className='btn-details'>Ver más</button>
        </div>
      </div>
    </article>
  );
};