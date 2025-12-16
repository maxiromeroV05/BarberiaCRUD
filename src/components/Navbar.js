import React, { useState } from 'react';
import CustomButton from './CustomButton';

function Navbar({ onLogout, onNavigate, paginaActual, usuarioActual, onDeleteUser, onEditUser }) {
  const [mostrarEditModal, setMostrarEditModal] = useState(false);
  const [nuevoUsername, setNuevoUsername] = useState(usuarioActual?.username || '');
  const [nuevoPassword, setNuevoPassword] = useState('');
  const [confirmarPassword, setConfirmarPassword] = useState('');
  const [mensajeEdicion, setMensajeEdicion] = useState('');
  const [cargandoEdicion, setCargandoEdicion] = useState(false);

  const menuItems = [
    { key: 'inicio', label: 'Inicio' },
    { key: 'servicios', label: 'Servicios' },
    { key: 'galeria', label: 'Galería' },
    { key: 'reservas', label: 'Reservas' },
    { key: 'contacto', label: 'Contacto' }
  ];

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    setCargandoEdicion(true);
    setMensajeEdicion('');

    // Validar que al menos uno de los dos campos se haya editado
    if (!nuevoUsername && !nuevoPassword) {
      setMensajeEdicion('Debes cambiar al menos el usuario o la contraseña.');
      setCargandoEdicion(false);
      return;
    }

    // Si hay nueva contraseña, validar que coincida
    if (nuevoPassword && nuevoPassword !== confirmarPassword) {
      setMensajeEdicion('Las contraseñas no coinciden.');
      setCargandoEdicion(false);
      return;
    }

    const result = await onEditUser(usuarioActual, nuevoUsername || undefined, nuevoPassword || undefined);
    setMensajeEdicion(result.message);
    
    if (result.success) {
      setTimeout(() => {
        setMostrarEditModal(false);
        setNuevoUsername(usuarioActual?.username || '');
        setNuevoPassword('');
        setConfirmarPassword('');
      }, 1500);
    }
    setCargandoEdicion(false);
  };

  return (
    <nav className="navbar">
      <div className="logo">
        <h2>BARBERÍA LA 34</h2>
      </div>
      <div className="nav-links">
        {menuItems.map(item => (
          <button
            key={item.key}
            className={`nav-link ${paginaActual === item.key ? 'active' : ''}`}
            onClick={() => onNavigate(item.key)}
          >
            {item.label}
          </button>
        ))}
        {usuarioActual && (
          <span className="usuario-info">
            Hola, {usuarioActual.username}
          </span>
        )}
        {usuarioActual && (
          <CustomButton variant="primary" size="small" onClick={() => setMostrarEditModal(true)}>
            Editar usuario
          </CustomButton>
        )}
        {usuarioActual && (
          <CustomButton variant="danger" size="small" onClick={() => onDeleteUser && onDeleteUser(usuarioActual)}>
            Eliminar usuario
          </CustomButton>
        )}
        <CustomButton variant="secondary" size="small" onClick={onLogout}>
          Cerrar Sesión
        </CustomButton>
      </div>

      {/* Modal de edición */}
      {mostrarEditModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>Editar usuario: {usuarioActual?.username}</h3>
              <button className="modal-close" onClick={() => setMostrarEditModal(false)}>✕</button>
            </div>
            <form onSubmit={handleEditSubmit} className="edit-form">
              <div className="form-group">
                <label htmlFor="edit-username">Nuevo usuario (dejar vacío para no cambiar)</label>
                <input
                  type="text"
                  id="edit-username"
                  value={nuevoUsername}
                  onChange={(e) => setNuevoUsername(e.target.value)}
                  placeholder={usuarioActual?.username}
                />
              </div>
              <div className="form-group">
                <label htmlFor="edit-password">Nueva contraseña (dejar vacío para no cambiar)</label>
                <input
                  type="password"
                  id="edit-password"
                  value={nuevoPassword}
                  onChange={(e) => setNuevoPassword(e.target.value)}
                  placeholder="Ingresa nueva contraseña"
                />
              </div>
              <div className="form-group">
                <label htmlFor="edit-confirm-password">Confirmar contraseña</label>
                <input
                  type="password"
                  id="edit-confirm-password"
                  value={confirmarPassword}
                  onChange={(e) => setConfirmarPassword(e.target.value)}
                  placeholder="Confirma la contraseña"
                />
              </div>
              <div className="modal-actions">
                <CustomButton type="submit" variant="primary" disabled={cargandoEdicion}>
                  {cargandoEdicion ? 'Guardando...' : 'Guardar cambios'}
                </CustomButton>
                <CustomButton type="button" variant="secondary" onClick={() => setMostrarEditModal(false)}>
                  Cancelar
                </CustomButton>
              </div>
              {mensajeEdicion && (
                <p className={`edit-message ${mensajeEdicion.includes('correctamente') ? 'success' : 'error'}`}>
                  {mensajeEdicion}
                </p>
              )}
            </form>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;