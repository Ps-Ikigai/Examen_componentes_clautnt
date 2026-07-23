import React from 'react';
import TiendaProductos from './TiendaProductos';
import FormularioRegistro from './FormularioRegistro';

function AppPrincipal() {
  return (
    <div style={{ padding: '20px', background: '#eef2f5', minHeight: '100vh' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '30px', color: '#333' }}>
        Evaluación - Programación de Componentes
      </h1>
      
      {/* Ejercicio 1: Componentes Padre/Hijo y Props */}
      <TiendaProductos />

      <hr style={{ border: '2px dashed #bbb', margin: '40px 0' }} />

      {/* Ejercicio 2 y 3: Formularios, Validaciones, Bootstrap y Servicios Cloud */}
      <FormularioRegistro />
    </div>
  );
}

export default AppPrincipal;