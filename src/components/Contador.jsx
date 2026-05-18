import React, { useState } from 'react';

export default function Contador() {
  const [count, setCount] = useState(0);

  const contadorColor = count > 0 ? 'var(--success-color)' : 'var(--danger-color)';

  return (
    <div style={{ padding: '15px', textAlign: 'center' }}>
      <h3>Contador Interactivo</h3>
      <h2 style={{ color: contadorColor, fontSize: '3rem', margin: '10px 0', border: 'none' }}>
        {count}
      </h2>
      
      <button 
        onClick={() => setCount(count - 1)} 
        disabled={count === 0}
        style={{ padding: '8px 15px', margin: '5px', cursor: count === 0 ? 'not-allowed' : 'pointer' }}
      >
        -1
      </button>

      <button 
        onClick={() => setCount(0)}
        style={{ padding: '8px 15px', margin: '5px', cursor: 'pointer', backgroundColor: '#555', color: '#fff', border: 'none' }}
      >
        Reset
      </button>

      <button 
        onClick={() => setCount(count + 1)}
        style={{ padding: '8px 15px', margin: '5px', cursor: 'pointer' }}
      >
        +1
      </button>
    </div>
  );
}