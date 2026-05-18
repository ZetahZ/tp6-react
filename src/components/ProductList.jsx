import React, { useState } from 'react';
import Card from './Card';

import imgArduino from '../assets/arduino.jpg';
import imgEsp32 from '../assets/esp32.jpg';
import imgPla from '../assets/pla_rojo.jpg';
import imgResina from '../assets/resina.jpg';
import imgOptica from '../assets/optica_led.jpg';
import imgManillar from '../assets/manillar.jpg';

const MIN_PRODUCTOS = [
  { id: 1, nombre: "Placa Arduino Uno R3", precio: 15000, categoria: "Electrónica", enStock: true, imagen: imgArduino },
  { id: 2, nombre: "Módulo ESP32 NodeMCU", precio: 12000, categoria: "Electrónica", enStock: false, imagen: imgEsp32 },
  { id: 3, nombre: "Filamento PLA Rojo 1kg", precio: 18000, categoria: "Impresión 3D", enStock: true, imagen: imgPla },
  { id: 4, nombre: "Resina UV Standard 1 Litro", precio: 25000, categoria: "Impresión 3D", enStock: false, imagen: imgResina },
  { id: 5, nombre: "Óptica LED Universal Moto", precio: 32000, categoria: "Repuestos", enStock: true, imagen: imgOptica },
  { id: 6, nombre: "Manillar Motard Aluminio", precio: 21000, categoria: "Repuestos", enStock: true, imagen: imgManillar }
];

export default function ProductList() {
  const [categoria, setCategoria] = useState('Todas');
  const [soloStock, setSoloStock] = useState(false);

  const productosFiltrados = MIN_PRODUCTOS.filter(prod => {
    const coincideCategoria = categoria === 'Todas' || prod.categoria === categoria;
    const coincideStock = !soloStock || prod.enStock;
    return coincideCategoria && coincideStock;
  });

  return (
    <div>
      <div style={{ display: 'flex', gap: '20px', marginBottom: '20px', alignItems: 'center', backgroundColor: '#222', padding: '15px', borderRadius: '5px' }}>
        <div>
          <label style={{ marginRight: '10px' }}>Categoría:</label>
          <select value={categoria} onChange={(e) => setCategoria(e.target.value)} style={{ padding: '8px', background: '#333', color: '#fff', border: '1px solid #555' }}>
            <option value="Todas">Todas</option>
            <option value="Electrónica">Electrónica</option>
            <option value="Impresión 3D">Impresión 3D</option>
            <option value="Repuestos">Repuestos</option>
          </select>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
          <input type="checkbox" id="stockCheck" checked={soloStock} onChange={(e) => setSoloStock(e.target.checked)} />
          <label htmlFor="stockCheck">Solo en Stock</label>
        </div>
      </div>

      {productosFiltrados.length === 0 ? (
        <p style={{ textAlign: 'center', color: 'var(--danger-color)', fontWeight: 'bold' }}>No hay productos que coincidan con los filtros.</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
          {productosFiltrados.map(producto => (
            <Card key={producto.id} titulo={producto.nombre} descripcion={`Categoría: ${producto.categoria}`} imagen={producto.imagen} precio={producto.precio}>
              <span style={{ color: producto.enStock ? 'var(--success-color)' : 'var(--danger-color)', fontWeight: 'bold' }}>
                {producto.enStock ? '✔ Disponible' : '✘ Sin Stock'}
              </span>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}