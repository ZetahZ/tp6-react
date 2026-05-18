import React, { useState } from 'react';
import './ContactForm.css';

export default function ContactForm() {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [mensaje, setMensaje] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Formulario enviado con éxito:', { nombre, email, mensaje });
    // Limpiamos los campos después de enviar
    setNombre('');
    setEmail('');
    setMensaje('');
  };

  // Validación básica: deshabilita el botón si algún campo está vacío
  const botonDeshabilitado = !nombre.trim() || !email.trim() || !mensaje.trim();

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit} className="contact-form">
        <div className="form-group">
          <label>Nombre:</label>
          <input 
            type="text" 
            value={nombre} 
            onChange={(e) => setNombre(e.target.value)} 
          />
        </div>
        <div className="form-group">
          <label>Email:</label>
          <input 
            type="email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
          />
        </div>
        <div className="form-group">
          <label>Mensaje:</label>
          <textarea 
            value={mensaje} 
            onChange={(e) => setMensaje(e.target.value)} 
          />
        </div>
        <button type="submit" disabled={botonDeshabilitado} className="submit-btn">
          Enviar Mensaje
        </button>
      </form>

      <div className="preview-box">
        <h3>Preview en Vivo</h3>
        <p><strong>Nombre:</strong> {nombre || <span className="placeholder">Escribiendo...</span>}</p>
        <p><strong>Email:</strong> {email || <span className="placeholder">Escribiendo...</span>}</p>
        <p><strong>Mensaje:</strong> {mensaje || <span className="placeholder">Escribiendo...</span>}</p>
      </div>
    </div>
  );
}