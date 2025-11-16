import React from 'react';
import './index.css';

function App() {
  const appStyle = {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px'
  };

  const containerStyle = {
    textAlign: 'center'
  };

  const titleStyle = {
    fontSize: '3rem',
    fontWeight: 'bold',
    color: 'white',
    marginBottom: '1rem'
  };

  const textStyle = {
    fontSize: '1.25rem',
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: '1.5rem'
  };

  const cardStyle = {
    background: 'white',
    padding: '2rem',
    borderRadius: '12px',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)'
  };

  const buttonStyle = {
    marginTop: '1rem',
    background: '#007acc',
    color: 'white',
    padding: '0.75rem 1.5rem',
    border: 'none',
    borderRadius: '6px',
    fontSize: '1rem',
    cursor: 'pointer'
  };

  return (
    <div style={appStyle}>
      <div style={containerStyle}>
        <h1 style={titleStyle}>ChatGPT Clone</h1>
        <p style={textStyle}>Vite + React is working! 🎉</p>
        <div style={cardStyle}>
          <p style={{ color: '#333', fontSize: '1.1rem' }}>
            Regular CSS is now configured correctly.
          </p>
          <button style={buttonStyle}>
            Test Button
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;