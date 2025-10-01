import React, { useState } from 'react';
import './App.css';

function App() {
  const [usuario, setUsuario] = useState('');
  const [contraseña, setContraseña] = useState('');
  const [mensaje, setMensaje] = useState('');

  const manejarLogin = (e) => {
    e.preventDefault();
    
    if (usuario === '' || contraseña === '') {
      setMensaje('Por favor, completa todos los campos');
      return;
    }
    
    // Aquí puedes agregar tu lógica de autenticación
    if (usuario === 'admin' && contraseña === '1234') {
      setMensaje('¡Login exitoso! Bienvenido ' + usuario);
    } else {
      setMensaje('Usuario o contraseña incorrectos');
    }
  };

  return (
    <div className="App">
      <div className="login-container">
        <div className="login-box">
          <h1>Iniciar Sesión</h1>
          <form onSubmit={manejarLogin}>
            <div className="form-group">
              <label htmlFor="usuario">Usuario</label>
              <input
                type="text"
                id="usuario"
                value={usuario}
                onChange={(e) => setUsuario(e.target.value)}
                placeholder="Ingresa tu usuario"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="contraseña">Contraseña</label>
              <input
                type="password"
                id="contraseña"
                value={contraseña}
                onChange={(e) => setContraseña(e.target.value)}
                placeholder="Ingresa tu contraseña"
              />
            </div>
            
            <button type="submit" className="btn-login">
              Acceder
            </button>
          </form>
          
          {mensaje && (
            <div className={`mensaje ${mensaje.includes('exitoso') ? 'exito' : 'error'}`}>
              {mensaje}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;