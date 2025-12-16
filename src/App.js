import React, { useState } from 'react';
import Navbar from './components/Navbar';
import CustomButton from './components/CustomButton';
import Home from './pages/Home';
import Servicios from './pages/Servicios';
import Galeria from './pages/Galeria';
import Reservas from './pages/Reservas';
import Contacto from './pages/Contacto';
import './styles/style.css';

// Componente principal de la aplicación
function App() {
  // Estado para controlar si el usuario está logueado
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  // Estado para almacenar los datos del usuario actual
  const [usuarioActual, setUsuarioActual] = useState(null);
  // Estado para controlar la página actual que se muestra
  const [paginaActual, setPaginaActual] = useState('inicio');
  // Estado para almacenar la lista de usuarios (local)
  const [usuarios, setUsuarios] = useState([
    { 
      id: 1,
      username: 'admin', 
      password: '1234'
    }
  ]);
  // Estado para controlar si mostrar el formulario de registro o login
  const [mostrarRegistro, setMostrarRegistro] = useState(false);
  // URL de la API de Xano para gestionar clientes
  const XANO_URL = 'https://x8ki-letl-twmt.n7.xano.io/api:iGiTEpOW/cliente';

  // Función para manejar el registro de nuevos usuarios
  const handleRegister = async (username, password, confirmPassword) => {
    // Validar que las contraseñas coincidan
    if (password !== confirmPassword) {
      return { success: false, message: 'Las contraseñas no coinciden' };
    }
    
    // Validar que el usuario no exista
    if (usuarios.find(u => u.username === username)) {
      return { success: false, message: 'El usuario ya existe' };
    }
    
    // Validar longitud mínima del usuario
    if (username.length < 3) {
      return { success: false, message: 'El usuario debe tener al menos 3 caracteres' };
    }
    
    // Validar longitud mínima de la contraseña
    if (password.length < 4) {
      return { success: false, message: 'La contraseña debe tener al menos 4 caracteres' };
    }
    
    // Intentar guardar en la base de datos remota (Xano)
    try {
      // Usar AbortController para evitar peticiones colgadas
      const controller = new AbortController();
      const timeoutMs = 10000; // 10 segundos de timeout
      const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

      // Hacer petición POST a la API de Xano
      const response = await fetch(XANO_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // Xano espera 'usuario' y 'contrasena'
        body: JSON.stringify({ usuario: username, contrasena: password }),
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      // Manejar respuesta no exitosa
      if (!response.ok) {
        // Intentar leer mensaje de error del servidor
        let errBody = null;
        let textBody = null;
        try { errBody = await response.json(); } catch (_) { /* no es JSON */ }
        try { textBody = await response.text(); } catch (_) { /* no se puede leer texto */ }
        const serverMsg = errBody?.message || errBody?.error || (textBody ? textBody.trim() : null);
        return { success: false, message: serverMsg || `Error al guardar en servidor: ${response.status} ${response.statusText}` };
      }

      // Procesar respuesta exitosa
      const created = await response.json().catch(() => null);

      // Crear nuevo usuario local
      const nuevoUsuario = {
        id: created?.id || (usuarios.length + 1),
        username: username,
        password: password
      };

      // Actualizar lista de usuarios local
      setUsuarios([...usuarios, nuevoUsuario]);
      return { success: true, message: 'Registro exitoso. Ahora puedes iniciar sesión.' };
    } catch (err) {
      return { success: false, message: 'Error de red al registrar usuario: ' + err.message };
    }
  };

  // Función para manejar el login de usuarios
  const handleLogin = (username, password) => {
    // Buscar usuario en la lista local
    const usuario = usuarios.find(u => u.username === username && u.password === password);
    if (usuario) {
      // Si se encuentra, establecer como logueado
      setIsLoggedIn(true);
      setUsuarioActual(usuario);
      return true;
    }
    return false;
  };

  // Función para manejar el logout
  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsuarioActual(null);
    setPaginaActual('inicio');
  };

  // Función para renderizar la página actual según el estado
  const renderPagina = () => {
    switch (paginaActual) {
      case 'servicios':
        return <Servicios />;
      case 'galeria':
        return <Galeria />;
      case 'reservas':
        return <Reservas />;
      case 'contacto':
        return <Contacto />;
      default:
        return <Home />;
    }
  };

  // Si no está logueado, mostrar pantalla de login/registro
  if (!isLoggedIn) {
    return (
      <div className="login-page">
        <div className="login-container">
          <h2>BARBERÍA LA 34</h2>
          {/* Mostrar formulario de registro o login según el estado */}
          {mostrarRegistro ? (
            <RegisterForm 
              onRegister={handleRegister} 
              onToggleForm={() => setMostrarRegistro(false)}
            />
          ) : (
            <LoginForm 
              onLogin={handleLogin} 
              onToggleForm={() => setMostrarRegistro(true)}
            />
          )}
        </div>
      </div>
    );
  }

  // Función para editar usuarios (local y remoto con PUT)
  const handleEditUser = async (userToEdit, nuevoUsername, nuevoPassword) => {
    if (!userToEdit) return { success: false, message: 'Usuario no válido' };
    
    // Validaciones básicas
    if (nuevoUsername && nuevoUsername.length < 3) {
      return { success: false, message: 'El usuario debe tener al menos 3 caracteres' };
    }
    if (nuevoPassword && nuevoPassword.length < 4) {
      return { success: false, message: 'La contraseña debe tener al menos 4 caracteres' };
    }

    try {
      const controller = new AbortController();
      const timeoutMs = 10000;
      const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

      // Solo enviar los campos que se hayan modificado
      const body = {};
      if (nuevoUsername) body.usuario = nuevoUsername;
      if (nuevoPassword) body.contrasena = nuevoPassword;

      const editUrl = `${XANO_URL}/${userToEdit.id}`;
      const response = await fetch(editUrl, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        let errBody = null;
        let textBody = null;
        try { errBody = await response.json(); } catch (_) { /* not JSON */ }
        try { textBody = await response.text(); } catch (_) { /* can't read text */ }
        const serverMsg = errBody?.message || errBody?.error || (textBody ? textBody.trim() : null);
        return { success: false, message: serverMsg || `Error al editar en servidor: ${response.status} ${response.statusText}` };
      }

      // Actualizar el usuario localmente
      const usuarioActualizado = { ...userToEdit };
      if (nuevoUsername) usuarioActualizado.username = nuevoUsername;
      if (nuevoPassword) usuarioActualizado.password = nuevoPassword;

      setUsuarios(prev => prev.map(u => u.id === userToEdit.id ? usuarioActualizado : u));

      // Si el usuario editado es el que está logueado, actualizar usuarioActual
      if (usuarioActual && usuarioActual.id === userToEdit.id) {
        setUsuarioActual(usuarioActualizado);
      }

      return { success: true, message: 'Usuario actualizado correctamente.' };
    } catch (err) {
      if (err.name === 'AbortError') {
        return { success: false, message: 'La petición de edición tardó demasiado (timeout).' };
      }
      return { success: false, message: 'Error de red al editar usuario: ' + err.message };
    }
  };

  // Función para eliminar usuarios (local y remoto)
  const handleDeleteUser = async (userToDelete) => {
    if (!userToDelete) return;
    // Confirmar eliminación
    const confirmed = window.confirm(`¿Eliminar al usuario '${userToDelete.username}'? Esta acción eliminará su cuenta de la base de datos y localmente.`);
    if (!confirmed) return;

    // Verificar que el usuario tenga ID válido
    const clienteId = userToDelete.id;
    if (!clienteId) {
      window.alert('No se puede eliminar: el usuario no tiene un id válido.');
      return;
    }

    // Llamada DELETE al endpoint Xano para eliminar el usuario
    try {
      const controller = new AbortController();
      const timeoutMs = 10000;
      const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

      const deleteUrl = `${XANO_URL}/${clienteId}`;
      const response = await fetch(deleteUrl, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      // Manejar errores en la eliminación
      if (!response.ok) {
        let errBody = null;
        let textBody = null;
        try { errBody = await response.json(); } catch (_) { /* no es JSON */ }
        try { textBody = await response.text(); } catch (_) { /* no se puede leer texto */ }
        const serverMsg = errBody?.message || errBody?.error || (textBody ? textBody.trim() : null);
        window.alert(`Error eliminando en servidor: ${serverMsg || `${response.status} ${response.statusText}`}`);
        return;
      }

      // Si la eliminación remota fue exitosa, eliminar localmente
      setUsuarios(prev => prev.filter(u => u.id !== userToDelete.id));

      // Si el usuario eliminado es el que está logueado, cerrar sesión
      if (usuarioActual && usuarioActual.id === userToDelete.id) {
        setIsLoggedIn(false);
        setUsuarioActual(null);
        setPaginaActual('inicio');
      }

      window.alert('Usuario eliminado correctamente (servidor y local).');
    } catch (err) {
      // Manejar errores de timeout y red
      if (err.name === 'AbortError') {
        window.alert('La petición de eliminación tardó demasiado y fue cancelada (timeout).');
        return;
      }
      window.alert('Error de red al intentar eliminar usuario: ' + err.message);
    }
  };

  // Renderizar aplicación principal cuando el usuario está logueado
  return (
    <div className="App">
      {/* Barra de navegación con funcionalidades */}
      <Navbar onLogout={handleLogout} onNavigate={setPaginaActual} paginaActual={paginaActual} usuarioActual={usuarioActual} onDeleteUser={handleDeleteUser} onEditUser={handleEditUser} />
      <main>
        {/* Renderizar la página actual */}
        {renderPagina()}
      </main>
    </div>
  );
}

// Componente para el formulario de login
function LoginForm({ onLogin, onToggleForm }) {
  // Estados para mensajes de error y éxito
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // Manejar envío del formulario de login
  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const username = formData.get('username');
    const password = formData.get('password');
    
    // Intentar hacer login
    if (onLogin(username, password)) {
      setError('');
      setSuccessMessage('');
    } else {
      setError('Usuario o contraseña incorrectos');
      setSuccessMessage('');
    }
  };

  return (
    <>
      <form className="login-form" onSubmit={handleSubmit}>
        <div className="input-group">
          <label htmlFor="username">Usuario</label>
          <input 
            type="text" 
            id="username" 
            name="username"
            placeholder="Ingresa tu usuario" 
            required 
          />
        </div>
        <div className="input-group">
          <label htmlFor="password">Contraseña</label>
          <input 
            type="password" 
            id="password" 
            name="password"
            placeholder="Ingresa tu contraseña" 
            required 
          />
        </div>
        <CustomButton type="submit" variant="primary">
          Iniciar Sesión
        </CustomButton>
        {/* Mostrar mensajes de error o éxito */}
        {error && <p className="error-message">{error}</p>}
        {successMessage && <p className="success-message">{successMessage}</p>}
      </form>
      <div className="toggle-form">
        <p>¿No tienes cuenta? <button type="button" onClick={onToggleForm} className="link-button">Regístrate aquí</button></p>
      </div>
    </>
  );
}

// Componente para el formulario de registro
function RegisterForm({ onRegister, onToggleForm }) {
  // Estados para mensajes y estado de carga
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Manejar envío del formulario de registro
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    const formData = new FormData(e.target);
    const username = formData.get('username');
    const password = formData.get('password');
    const confirmPassword = formData.get('confirmPassword');

    try {
      // Intentar registrar usuario
      const result = await onRegister(username, password, confirmPassword);

      if (result.success) {
        setError('');
        setSuccessMessage(result.message);
        e.target.reset();
        // Cambiar automáticamente al login después de 2 segundos
        setTimeout(() => {
          onToggleForm();
        }, 2000);
      } else {
        setError(result.message);
        setSuccessMessage('');
      }
    } catch (err) {
      setError('Error inesperado: ' + (err?.message || err));
      setSuccessMessage('');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <form className="login-form" onSubmit={handleSubmit}>
        <div className="input-group">
          <label htmlFor="reg-username">Usuario</label>
          <input 
            type="text" 
            id="reg-username" 
            name="username"
            placeholder="Crea un usuario" 
            required 
          />
        </div>
        <div className="input-group">
          <label htmlFor="reg-password">Contraseña</label>
          <input 
            type="password" 
            id="reg-password" 
            name="password"
            placeholder="Crea una contraseña" 
            required 
          />
        </div>
        <div className="input-group">
          <label htmlFor="reg-confirm-password">Confirmar Contraseña</label>
          <input 
            type="password" 
            id="reg-confirm-password" 
            name="confirmPassword"
            placeholder="Confirma tu contraseña" 
            required 
          />
        </div>
        <CustomButton type="submit" variant="primary" disabled={isSubmitting}>
          {isSubmitting ? 'Registrando...' : 'Registrarse'}
        </CustomButton>
        {/* Mostrar mensajes de error o éxito */}
        {error && <p className="error-message">{error}</p>}
        {successMessage && <p className="success-message">{successMessage}</p>}
      </form>
      <div className="toggle-form">
        <p>¿Ya tienes cuenta? <button type="button" onClick={onToggleForm} className="link-button">Inicia sesión aquí</button></p>
      </div>
    </>
  );
}

export default App;