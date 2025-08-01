import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { auth } from '../../firebase';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';

function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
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
    if (!formData.name.trim()) newErrors.name = 'El nombre es requerido';
    if (!formData.email.trim()) {
      newErrors.email = 'El correo es requerido';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'El correo no es válido';
    }
    if (!formData.password) {
      newErrors.password = 'La contraseña es requerida';
    } else if (formData.password.length < 6) {
      newErrors.password = 'La contraseña debe tener al menos 6 caracteres';
    }
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Las contraseñas no coinciden';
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
      const userCredential = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
      await updateProfile(userCredential.user, { displayName: formData.name });
      setErrors({});
      alert('Registro exitoso. Ahora puedes iniciar sesión.');
      setFormData({ name: '', email: '', password: '', confirmPassword: '' });
      navigate('/login');
    } catch (error) {
      setErrors({ general: error.message });
    }
  };

  return (
    <div className="container mx-auto p-4 max-w-md">
      <h2 className="text-center text-2xl font-bold mb-4">Registro</h2>
      <div className="formulario bg-white p-6 rounded-lg shadow-md">
        <fieldset>
          <legend className="text-lg font-semibold mb-2">Crear Cuenta</legend>
          <div className="campo mb-4">
            <label htmlFor="name" className="block text-sm font-medium">Nombre</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Tu Nombre"
              className="w-full p-2 border rounded-md"
            />
          </div>
          {errors.name && <p className="errors text-red-500 text-sm">{errors.name}</p>}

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

          <div className="campo mb-4">
            <label htmlFor="confirmPassword" className="block text-sm font-medium">Confirmar Contraseña</label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirma tu Contraseña"
              className="w-full p-2 border rounded-md"
            />
          </div>
          {errors.confirmPassword && <p className="errors text-red-500 text-sm">{errors.confirmPassword}</p>}
          {errors.general && <p className="errors text-red-500 text-sm">{errors.general}</p>}

          <button type="submit" className="btn w-full bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600" onClick={handleSubmit}>Registrarse</button>
        </fieldset>
        <Link to="/login" className="enlace block text-center text-blue-500 mt-4">¿Ya tienes cuenta? Inicia Sesión</Link>
      </div>
    </div>
  );
}

export default Register;