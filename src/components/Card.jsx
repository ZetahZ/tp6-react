import React from 'react';
import './Card.css';

export default function Card({ titulo, descripcion, imagen, precio = 0, children }) {
  return (
    <div className="card">
      <img src={imagen} alt={titulo} className="card-img" />
      <div className="card-body">
        <h3>{titulo}</h3>
        <p>{descripcion}</p>
        <div className="card-price">${precio}</div>
        <div className="card-extra">
          {children}
        </div>
      </div>
    </div>
  );
}