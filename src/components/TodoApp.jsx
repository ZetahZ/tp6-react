import React, { useState } from 'react';

export default function TodoApp() {
  const [tareas, setTareas] = useState([]);
  const [inputTarea, setInputTarea] = useState('');

  const agregarTarea = (e) => {
    e.preventDefault();
    if (!inputTarea.trim()) return; 

    const nuevaTarea = {
      id: Date.now(),
      texto: inputTarea,
      completada: false
    };

    setTareas([...tareas, nuevaTarea]);
    setInputTarea('');
  };

  const toggleCompletada = (id) => {
    setTareas(tareas.map(t => t.id === id ? { ...t, completada: !t.completada } : t));
  };

  const eliminarTarea = (id) => {
    setTareas(tareas.filter(t => t.id !== id));
  };

  // Contador de pendientes dinámico
  const pendientes = tareas.filter(t => !t.completada).length;

  return (
    <div style={{ maxWidth: '500px', margin: '0 auto' }}>
      <form onSubmit={agregarTarea} style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
        <input 
          type="text" 
          value={inputTarea} 
          onChange={(e) => setInputTarea(e.target.value)}
          placeholder="Ej: Estudiar para Electrónica Analógica..."
          style={{ flexGrow: 1, padding: '10px', borderRadius: '5px', border: '1px solid #444', backgroundColor: '#222', color: '#fff' }}
        />
        <button type="submit" style={{ padding: '10px 15px', backgroundColor: 'var(--primary-color)', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}>
          Añadir
        </button>
      </form>

      <div style={{ marginBottom: '15px', color: 'var(--text-muted)' }}>
        Tareas pendientes: <strong style={{ color: 'var(--primary-color)' }}>{pendientes}</strong>
      </div>

      {tareas.length === 0 ? (
        <p style={{ fontStyle: 'italic', color: 'var(--text-muted)', textAlign: 'center' }}>No hay tareas por el momento.</p>
      ) : (
        <ul style={{ listStyle: 'none' }}>
          {tareas.map(tarea => (
            <li 
              key={tarea.id} 
              style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center', 
                padding: '10px', 
                backgroundColor: '#222', 
                marginBottom: '8px', 
                borderRadius: '5px',
                borderLeft: tarea.completada ? '4px solid var(--success-color)' : '4px solid var(--primary-color)'
              }}
            >
              <span 
                onClick={() => toggleCompletada(tarea.id)}
                style={{ 
                  cursor: 'pointer', 
                  textDecoration: tarea.completada ? 'line-through' : 'none', 
                  color: tarea.completada ? 'var(--text-muted)' : 'var(--text-color)' 
                }}
              >
                {tarea.texto}
              </span>
              <button 
                onClick={() => eliminarTarea(tarea.id)}
                style={{ backgroundColor: 'transparent', color: 'var(--danger-color)', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}
              >
                Eliminar
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}