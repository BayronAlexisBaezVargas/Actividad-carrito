import 'bootstrap/dist/css/bootstrap.min.css';
import React,{ useState } from 'react';

export default function App() {
//guardar el estado de los productos del carrito
const [carrito, setCarrito] = useState([]);

  // Productos de la tienda
  const productos = [
    { id: 1, nombre: 'Crash bandicoot', precio: 50000 },
    { id: 2, nombre: 'Mario Kart', precio: 60000 },
    { id: 3, nombre: 'Snow man', precio: 50000 },
    { id: 4, nombre: 'Metal slug', precio: 10000 }
  ];

  // Funcion para agregar un producto al carrito
  const agregarAlCarrito = (productoAgregado) => {
    // Primero, buscamos si el producto ya existe en el carrito.
    const productoExistente = carrito.find(item => item.id === productoAgregado.id);

    if (productoExistente) {
      const nuevoCarrito = carrito.map(item =>
        item.id === productoAgregado.id
          ? { ...item, cantidad: item.cantidad + 1 } 
          : item 
      );
      setCarrito(nuevoCarrito);
    } else {
      setCarrito([...carrito, { ...productoAgregado, cantidad: 1 }]);
    }
  };

  const eliminarDelCarrito = (index) => {
    const nuevoCarrito = carrito.filter((_, i) => i !== index);
    setCarrito(nuevoCarrito);
  };

  // Calcular el total del carrito multiplicando precio por cantidad.
  // 'p' es el producto actual en el carrito que se está procesando.
  // 'reduce' recorre el array y acumula el resultado en 'sum'.
  const total = carrito.reduce((sum, p) => sum + p.precio * p.cantidad, 0);

  return (
    <div className="container py-4">
      <h1 className='mb-4 text-center'>Carrito de compras</h1>

      {/* Lista de productos */}
      <h4 className='mt-4'>Productos disponibles</h4>
      <div className='row'>
        {productos.map((p) => (
          <div key={p.id} className='col-md-4 mb-3'>
            <div className='card h-100'>
              <div className='card-body d-flex flex-column'>
                <h5 className='card-title'>{p.nombre}</h5>
                <p className='card-text'>${p.precio.toLocaleString()}</p>
                <button onClick={() => agregarAlCarrito(p)} className='btn btn-primary mt-auto'>
                  Agregar al carrito
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Seccion del carrito */}
      <h4 className='mt-5'>Tu Carrito</h4>
      
      {carrito.length === 0 ? (
        <p className='text-muted'>Tu carrito está vacío.</p>
      ) : (
        <ul className='list-group mb-3'>
          {carrito.map((item, index) => (
            <li key={index} className='list-group-item d-flex justify-content-between align-items-center'>
              {/* Muestra el nombre del producto y su cantidad */}
              {item.nombre} <span className="badge bg-secondary rounded-pill">x{item.cantidad}</span>
              <div>
                {/* Muestra el subtotal del producto (precio * cantidad) */}
                <span className='me-3'>${(item.precio * item.cantidad).toLocaleString()}</span>
                <button className='btn btn-danger btn-sm' onClick={() => eliminarDelCarrito(index)}>Eliminar</button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {/* Muestra el total a pagar */}
      <div className='alert alert-info fs-5'>
        Total a pagar: <strong>${total.toLocaleString()}</strong>
      </div>
    </div>
  );
}



