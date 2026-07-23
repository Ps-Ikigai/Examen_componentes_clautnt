import React, { useState } from 'react';
import { firestore } from './firebaseConfig';
import { collection, addDoc } from "firebase/firestore";

function FormularioRegistro() {
  const [form, setForm] = useState({ titulo: '', descripcion: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.titulo.trim() || !form.descripcion.trim()) {
      setError('Por favor, completa todos los campos.');
      return;
    }

    if (form.descripcion.length < 5) {
      setError('La descripción debe tener al menos 5 caracteres.');
      return;
    }

    setError('');

    try {
      await addDoc(collection(firestore, "registros"), {
        titulo: form.titulo,
        descripcion: form.descripcion,
        fecha: new Date()
      });

      alert('¡Datos guardados exitosamente en Firestore!');
      setForm({ titulo: '', descripcion: '' });
    } catch (err) {
      console.error("Error al guardar en Firebase: ", err);
      alert("Hubo un error al guardar los datos.");
    }
  };

  return (
    <div className="container mt-4" style={{ maxWidth: '500px' }}>
      <div className="card shadow p-4 border-0">
        <h2 className="text-center mb-4 text-primary">Registro en Firestore</h2>
        
        {error && <div className="alert alert-danger py-2">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-bold">Título:</label>
            <input 
              type="text" 
              name="titulo" 
              className="form-control"
              value={form.titulo} 
              onChange={handleChange} 
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-bold">Descripción:</label>
            <textarea 
              name="descripcion" 
              className="form-control"
              rows="3"
              value={form.descripcion} 
              onChange={handleChange} 
            />
          </div>

          <button type="submit" className="btn btn-primary w-100 py-2">
            Guardar en Firebase
          </button>
        </form>
      </div>
    </div>
  );
}

export default FormularioRegistro;