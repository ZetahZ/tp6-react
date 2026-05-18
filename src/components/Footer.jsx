import React from 'react';

export default function Footer() {
  return (
    <footer style={{ textAlign: 'center', padding: '20px', backgroundColor: '#1f1f1f', marginTop: '40px', color: 'var(--text-muted)' }}>
      <p>&copy; {new Date().getFullYear()} ZetahZ. Todos los derechos reservados.</p>
    </footer>
  );
}