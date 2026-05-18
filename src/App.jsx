import React from 'react';
import './App.css';
import Header from './components/Header';
import Footer from './components/Footer';
import Card from './components/Card';
import Contador from './components/Contador';
import ContactForm from './components/ContactForm';
import ProductList from './components/ProductList';
import TodoApp from './components/TodoApp';

import imgArduino from './assets/arduino.jpg';
import imgEsp32 from './assets/esp32.jpg';
import imgPla from './assets/pla_rojo.jpg';
import imgManillar from './assets/manillar.jpg';
import imgSoporte from './assets/soporte.jpg';

export default function App() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header />
      
      <main className="container" style={{ flexGrow: 1 }}>
        
        <section>
          <h2>Punto 2: Cards Reutilizables (Props Estáticas)</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '20px' }}>
            <Card 
              titulo="Impresora 3D Ender 3 V3" 
              descripcion="Estructura CoreXZ de alta velocidad, ideal para emprender." 
              imagen={imgPla} 
              precio={380000}
            />
            <Card 
              titulo="Kit Robótica Avanzado" 
              descripcion="Incluye sensores, servomotores y placas de desarrollo." 
              imagen={imgEsp32} 
              precio={45000}
            />
            <Card 
              titulo="Diseño Web Corporativo" 
              descripcion="Sitios optimizados a medida para tu marca o negocio." 
              imagen={imgArduino} 
              precio={120000}
            />
            <Card 
              titulo="Soporte Técnico Notebooks" 
              descripcion="Diagnóstico y rebalanceo de placas madre y componentes." 
              imagen={imgSoporte}
            >
              <small style={{ color: 'var(--text-muted)' }}>* Presupuesto previo sin cargo</small>
            </Card>
          </div>
        </section>

        <section>
          <h2>Punto 3: Estado Local (Contador)</h2>
          <Contador />
        </section>

        <section>
          <h2>Punto 4: Formulario de Contacto</h2>
          <ContactForm />
        </section>

        <section>
          <h2>Punto 5: Catálogo Avanzado (Filtros)</h2>
          <ProductList />
        </section>

        <section>
          <h2>Punto 6: Gestor de Tareas (CRUD)</h2>
          <TodoApp />
        </section>

      </main>

      <Footer />
    </div>
  );
}