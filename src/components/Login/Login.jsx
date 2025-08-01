import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { auth } from '../../firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';

function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.email.trim()) {
      newErrors.email = 'El correo es requerido';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'El correo no es válido';
    }
    if (!formData.password) {
      newErrors.password = 'La contraseña es requerida';
    }
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      await signInWithEmailAndPassword(auth, formData.email, formData.password);
      setErrors({});
      alert('Inicio de sesión exitoso.');
      navigate('/dashboard'); // Redirigir a Dashboard (ruta /)
    } catch (error) {
      setErrors({ general: 'Correo o contraseña incorrectos' });
    }
  };

  return (
    <div className="container mx-auto p-4 max-w-md">
      <h2 className="text-center text-2xl font-bold mb-4">Iniciar Sesión</h2>
      <div className="formulario bg-white p-6 rounded-lg shadow-md">
        <fieldset>
          <legend className="text-lg font-semibold mb-2">Acceder</legend>
          <div className="campo mb-4">
            <label htmlFor="email" className="block text-sm font-medium">Correo</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Tu Correo"
              className="w-full p-2 border rounded-md"
            />
          </div>
          {errors.email && <p className="errors text-red-500 text-sm">{errors.email}</p>}

          <div className="campo mb-4">
            <label htmlFor="password" className="block text-sm font-medium">Contraseña</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Tu Contraseña"
              className="w-full p-2 border rounded-md"
            />
          </div>
          {errors.password && <p className="errors text-red-500 text-sm">{errors.password}</p>}
          {errors.general && <p className="errors text-red-500 text-sm">{errors.general}</p>}

          <button type="submit" className="btn w-full bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600" onClick={handleSubmit}>Iniciar Sesión</button>
        </fieldset>
        <Link to="/registro" className="enlace block text-center text-blue-500 mt-4">¿No tienes cuenta? Regístrate</Link>
      </div>
    </div>
  );
}

export default Login;