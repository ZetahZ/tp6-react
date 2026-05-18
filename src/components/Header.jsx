import React from 'react';

export default function Header() {
  return (
    <header style={{ backgroundColor: '#1f1f1f', padding: '15px 20px', display: 'flex', justifyContent: 'between', alignItems: 'center', borderBottom: '3px solid var(--primary-color)' }}>
      <h1 style={{ color: 'var(--primary-color)' }}>ZetahZ App</h1>
      <nav>
        <span style={{ margin: '0 10px', cursor: 'pointer' }}>Inicio</span>
        <span style={{ margin: '0 10px', cursor: 'pointer' }}>Productos</span>
      </nav>
    </header>
  );
}