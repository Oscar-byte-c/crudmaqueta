import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth } from '../firebase';
import { signOut, onAuthStateChanged } from 'firebase/auth';
import { database } from '../firebase'; // Importa la base de datos
import { ref, set, push } from 'firebase/database';

const Dashboard = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    imagen: '',
    precio: '',
    descripcion: ''
  });
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // Monitor authentication state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
      } else {
        navigate('/login');
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const maquetaRef = push(ref(database, 'maquetas')); // Genera una clave única
    set(maquetaRef, {
      nombre: formData.nombre,
      imagen: formData.imagen,
      precio: formData.precio,
      descripcion: formData.descripcion,
      usuario: user ? user.uid : null, // Opcional: agrega el ID del usuario
      timestamp: Date.now() // Opcional: agrega marca de tiempo
    })
      .then(() => {
        console.log('Datos guardados con éxito:', formData);
        alert('Maqueta creada: ' + formData.nombre);
        setFormData({ nombre: '', imagen: '', precio: '', descripcion: '' }); //CUIDADITO DAÑAS MI CODIGO NO
      })
      .catch((error) => {
        console.error('Error al guardar datos:', error);
        alert('Error al guardar la maqueta');
      });
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/login');
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  const handleGoHome = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <section className="header_projects">
        <p>Bienvenido {user ? user.displayName || user.email.split('@')[0] : ''} - </p>
        <div className="header-actions">
          <button className="theme-toggle">🌙</button>
          <button className="home-btn" onClick={handleGoHome}>Inicio</button>
          <button className="logout-btn" onClick={handleLogout}>Salir</button>
        </div>
      </section>

      <section className="container_projects">
        <section className="form-section">
          <h4>Crear</h4>
          <p>Módulo para crear maquetas</p>

          <form className="route-form formulario" onSubmit={handleSubmit}>
            <fieldset>
              <legend>Crear Maqueta</legend>
              <div className="campo">
                <label>Nombre:</label>
                <input
                  type="text"
                  placeholder="Nombre de la maqueta"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                />
              </div>
              <div className="campo">
                <label>Imagen:</label>
                <input
                  type="url"
                  placeholder="URL de imagen de la maqueta"
                  name="imagen"
                  value={formData.imagen}
                  onChange={handleChange}
                />
              </div>
              <div className="campo">
                <label>Precio:</label>
                <input
                  type="number"
                  placeholder="Precio de la maqueta"
                  name="precio"
                  value={formData.precio}
                  onChange={handleChange}
                />
              </div>
              <div className="campo">
                <label>Descripción:</label>
                <textarea
                  placeholder="Descripción de la maqueta"
                  name="descripcion"
                  value={formData.descripcion}
                  onChange={handleChange}
                />
              </div>
              <input className="btn submit-btn" type="submit" value="Enviar" />
            </fieldset>
          </form>
        </section>

        <section className="routes-section">
          <h4>Listar</h4>
          <div className="no-routes">No existen registros...</div>
          <p>Módulo para listar maquetas</p>
        </section>
      </section>
    </div>
  );
};

export default Dashboard;