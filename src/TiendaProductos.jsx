import React, { useState } from 'react';


function ProductItem({ producto, agregarAlCarrito }) {
  return (
    <div style={{ border: '1px solid #ccc', padding: '15px', margin: '10px', borderRadius: '5px', background: 'white' }}>
      <h3>{producto.nombre}</h3>
      <p>Precio: ${producto.precio}</p>
      <button onClick={() => agregarAlCarrito(producto)}>
        Agregar al Carrito
      </button>
    </div>
  );
}

function TiendaProductos() {
  const [productos] = useState([
    { id: 1, nombre: 'Notebook Gamer', precio: 850000 },
    { id: 2, nombre: 'Mouse Inalámbrico', precio: 25000 },
    { id: 3, nombre: 'Teclado Mecánico', precio: 45000 }
  ]);

  const [carrito, setCarrito] = useState([]);

  const agregarAlCarrito = (productoSeleccionado) => {
    setCarrito([...carrito, productoSeleccionado]);
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial', background: '#fdfdfd', border: '2px solid #333', maxWidth: '600px', margin: '20px auto' }}>
      <h2>Ejercicio 1: Mi Tienda Web - Componentes React</h2>
      <hr />
      <h3>Lista de Productos</h3>
      <div style={{ display: 'flex', gap: '10px' }}>
        {productos.map((prod) => (
          <ProductItem 
            key={prod.id} 
            producto={prod} 
            agregarAlCarrito={agregarAlCarrito} 
          />
        ))}
      </div>
      <hr />
      <h3>Carrito de Compras</h3>
      <p>Cantidad de productos en el carrito: <strong>{carrito.length}</strong></p>
      <ul>
        {carrito.map((item, index) => (
          <li key={index}>
            {item.nombre} - ${item.precio}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TiendaProductos;