import { useState } from 'react'
import { productosData } from './data/productos'
import './App.css'

function App() {
  const [productos, setProductos] = useState(productosData)
  
  const [searchTerm, setSearchTerm] = useState('')
  const [newProducto, setNewProducto] = useState({
    nombre: '',
    precio: ''
  })
  const [showForm, setShowForm] = useState(false)

  // Filtrar productos según el término de búsqueda
  const productosFiltrados = productos.filter(producto =>
    producto.nombre.toLowerCase().includes(searchTerm.toLowerCase())
  )

  // Agregar nuevo producto
  const handleAddProducto = (e) => {
    e.preventDefault()
    
    if (!newProducto.nombre || !newProducto.precio) {
      alert('Por favor completa nombre y precio')
      return
    }

    const nuevoProducto = {
      id: Math.max(...productos.map(p => p.id), 0) + 1,
      nombre: newProducto.nombre,
      precio: parseFloat(newProducto.precio)
    }

    setProductos([...productos, nuevoProducto])
    setNewProducto({ nombre: '', precio: '' })
    setShowForm(false)
  }

  // Eliminar producto
  const handleDeleteProducto = (id) => {
    setProductos(productos.filter(p => p.id !== id))
  }

  return (
    <div className="container">
      <h1>Gestión de Productos</h1>
      
      {/* Búsqueda */}
      <div className="search-section">
        <input
          type="text"
          placeholder="🔍 Buscar producto..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      {/* Botón para agregar producto */}
      <button 
        className="btn-add"
        onClick={() => setShowForm(!showForm)}
      >
        {showForm ? '✕ Cancelar' : '+ Agregar Producto'}
      </button>

      {/* Formulario para agregar producto */}
      {showForm && (
        <form className="form-container" onSubmit={handleAddProducto}>
          <div className="form-group">
            <label htmlFor="nombre">Nombre:</label>
            <input
              id="nombre"
              type="text"
              placeholder="Ej: Monitor"
              value={newProducto.nombre}
              onChange={(e) => setNewProducto({...newProducto, nombre: e.target.value})}
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="precio">Precio:</label>
            <input
              id="precio"
              type="number"
              placeholder="Ej: 250.50"
              step="0.01"
              value={newProducto.precio}
              onChange={(e) => setNewProducto({...newProducto, precio: e.target.value})}
              className="form-input"
            />
          </div>

          <button type="submit" className="btn-submit">
            Guardar Producto
          </button>
        </form>
      )}

      {/* Lista de productos */}
      <div className="products-section">
        <h2>Productos ({productosFiltrados.length})</h2>
        
        {productosFiltrados.length === 0 ? (
          <p className="no-products">No hay productos disponibles</p>
        ) : (
          <div className="products-grid">
            {productosFiltrados.map(producto => (
              <div key={producto.id} className="product-card">
                <h3>{producto.nombre}</h3>
                <p className="price">☀️ {producto.precio.toFixed(2)}</p>
                <button 
                  className="btn-delete"
                  onClick={() => handleDeleteProducto(producto.id)}
                >
                  🗑️ Eliminar
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default App
