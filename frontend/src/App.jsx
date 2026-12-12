
import { useState, useEffect } from 'react'
import { api } from './services/api'
import './App.css'

function App() {
    const [pagina, setPagina] = useState('Inicio')
    const [productos, setProductos] = useState([])
    const [proveedores, setProveedores] = useState([])
    const [movimientos, setMovimientos] = useState([])
    const [cargando, setCargando] = useState(false)
    const [error, setError] = useState('')
    const [mensaje, setMensaje] = useState('')
    const [mostrarFormulario, setMostrarFormulario] = useState(false)
    const [editando, setEditando] = useState(null)

    const formularioProductoInicial = {
        nombre: '',
        precio: '',
        cantidad: '',
        proveedorId: ''
    }

    const formularioProveedorInicial = {
        nombre: '',
        telefono: '',
        correo: ''
    }

    const formularioMovimientoInicial = {
        productoId: '',
        tipo: 'Entrada',
        cantidad: '',
        observacion: ''
    }

    const [formularioProducto, setFormularioProducto] = useState(formularioProductoInicial)
    const [formularioProveedor, setFormularioProveedor] = useState(formularioProveedorInicial)
    const [formularioMovimiento, setFormularioMovimiento] = useState(formularioMovimientoInicial)

    const menu = [
        { nombre: 'Inicio', icono: '⌂' },
        { nombre: 'Productos', icono: '▣' },
        { nombre: 'Proveedores', icono: '♧' },
        { nombre: 'Movimientos', icono: '⇄' }
    ]

    async function cargarDatos() {
        setCargando(true)
        setError('')

        try {
            const [listaProductos, listaProveedores] = await Promise.all([
                api.obtenerProductos(),
                api.obtenerProveedores()
            ])

            setProductos(listaProductos)
            setProveedores(listaProveedores)
        } catch (e) {
            setError(e.message)
        } finally {
            setCargando(false)
        }
    }

    async function cargarMovimientos() {
        try {
            const lista = await api.obtenerMovimientos()
            setMovimientos(lista)
        } catch (e) {
            setError(e.message)
        }
    }

    useEffect(() => {
        cargarDatos()
    }, [])

    function cambiarPagina(nombre) {
        setPagina(nombre)
        setMostrarFormulario(false)
        setEditando(null)
        setMensaje('')
        setError('')

        if (nombre === 'Movimientos') {
            cargarMovimientos()
            cargarDatos()
        }
    }

    function cambiarCampoProducto(e) {
        setFormularioProducto({
            ...formularioProducto,
            [e.target.name]: e.target.value
        })
    }

    function cambiarCampoProveedor(e) {
        setFormularioProveedor({
            ...formularioProveedor,
            [e.target.name]: e.target.value
        })
    }

    function cambiarCampoMovimiento(e) {
        setFormularioMovimiento({
            ...formularioMovimiento,
            [e.target.name]: e.target.value
        })
    }

    // PRODUCTOS

    function nuevoProducto() {
        setFormularioProducto(formularioProductoInicial)
        setEditando(null)
        setMostrarFormulario(true)
    }

    function editarProducto(producto) {
        setFormularioProducto({
            nombre: producto.nombre ?? '',
            precio: producto.precio ?? '',
            cantidad: producto.cantidad ?? '',
            proveedorId: producto.proveedorId ?? ''
        })
        setEditando(producto.id)
        setMostrarFormulario(true)
    }

    async function guardarProducto(e) {
        e.preventDefault()
        setError('')
        setMensaje('')

        const producto = {
            nombre: formularioProducto.nombre.trim(),
            precio: Number(formularioProducto.precio),
            cantidad: Number(formularioProducto.cantidad),
            proveedorId: Number(formularioProducto.proveedorId)
        }

        if (!producto.nombre || producto.precio < 0 ||
            producto.cantidad < 0 || !producto.proveedorId) {
            setError('Completa todos los campos correctamente.')
            return
        }

        try {
            if (editando !== null) {
                await api.actualizarProducto(editando, producto)
                setMensaje('Producto actualizado correctamente.')
            } else {
                await api.crearProducto(producto)
                setMensaje('Producto registrado correctamente.')
            }

            setMostrarFormulario(false)
            setFormularioProducto(formularioProductoInicial)
            setEditando(null)
            await cargarDatos()
        } catch (e) {
            setError(e.message)
        }
    }

    async function eliminarProducto(id) {
        if (!window.confirm('¿Seguro que deseas eliminar este producto?')) return

        try {
            setError('')
            await api.eliminarProducto(id)
            setMensaje('Producto eliminado correctamente.')
            await cargarDatos()
        } catch (e) {
            setError(e.message)
        }
    }

    // PROVEEDORES

    function nuevoProveedor() {
        setFormularioProveedor(formularioProveedorInicial)
        setEditando(null)
        setMostrarFormulario(true)
    }

    function editarProveedor(proveedor) {
        setFormularioProveedor({
            nombre: proveedor.nombre ?? '',
            telefono: proveedor.telefono ?? '',
            correo: proveedor.correo ?? ''
        })
        setEditando(proveedor.id)
        setMostrarFormulario(true)
    }

    async function guardarProveedor(e) {
        e.preventDefault()
        setError('')
        setMensaje('')

        const proveedor = {
            nombre: formularioProveedor.nombre.trim(),
            telefono: formularioProveedor.telefono.trim(),
            correo: formularioProveedor.correo.trim()
        }

        if (!proveedor.nombre || !proveedor.telefono || !proveedor.correo) {
            setError('Completa todos los campos del proveedor.')
            return
        }

        try {
            if (editando !== null) {
                await api.actualizarProveedor(editando, proveedor)
                setMensaje('Proveedor actualizado correctamente.')
            } else {
                await api.crearProveedor(proveedor)
                setMensaje('Proveedor registrado correctamente.')
            }

            setMostrarFormulario(false)
            setFormularioProveedor(formularioProveedorInicial)
            setEditando(null)
            await cargarDatos()
        } catch (e) {
            setError(e.message)
        }
    }

    async function eliminarProveedor(id) {
        const tieneProductos = productos.some(
            producto => producto.proveedorId === id
        )

        if (tieneProductos) {
            setError('No puedes eliminar este proveedor porque tiene productos asociados.')
            return
        }

        if (!window.confirm('¿Seguro que deseas eliminar este proveedor?')) return

        try {
            setError('')
            await api.eliminarProveedor(id)
            setMensaje('Proveedor eliminado correctamente.')
            await cargarDatos()
        } catch (e) {
            setError(e.message)
        }
    }

    // MOVIMIENTOS

    async function guardarMovimiento(e) {
        e.preventDefault()
        setError('')
        setMensaje('')

        const movimiento = {
            productoId: Number(formularioMovimiento.productoId),
            tipo: formularioMovimiento.tipo,
            cantidad: Number(formularioMovimiento.cantidad),
            observacion: formularioMovimiento.observacion.trim()
        }

        if (!movimiento.productoId || movimiento.cantidad <= 0) {
            setError('Selecciona un producto e indica una cantidad mayor que cero.')
            return
        }

        try {
            await api.crearMovimiento(movimiento)

            setMensaje(
                movimiento.tipo === 'Entrada'
                    ? 'Entrada registrada. El inventario fue actualizado.'
                    : 'Salida registrada. El inventario fue actualizado.'
            )

            setFormularioMovimiento(formularioMovimientoInicial)
            setMostrarFormulario(false)

            await cargarDatos()
            await cargarMovimientos()
        } catch (e) {
            setError(e.message)
        }
    }

    function nuevoMovimiento() {
        setFormularioMovimiento(formularioMovimientoInicial)
        setMostrarFormulario(true)
        setError('')
        setMensaje('')
    }

    const totalUnidades = productos.reduce(
        (total, producto) => total + Number(producto.cantidad || 0), 0
    )

    return (
        <div className="app">
            <aside className="sidebar">
                <div className="brand">
                    <div className="brand-icon">🔧</div>
                    <div>
                        <h2>TallerPro</h2>
                        <span>GESTIÓN DE INVENTARIO</span>
                    </div>
                </div>

                <p className="menu-title">MENÚ PRINCIPAL</p>

                <nav>
                    {menu.map(item => (
                        <button
                            key={item.nombre}
                            className={pagina === item.nombre ? 'menu-item active' : 'menu-item'}
                            onClick={() => cambiarPagina(item.nombre)}
                        >
                            <span>{item.icono}</span>
                            {item.nombre}
                        </button>
                    ))}
                </nav>

                <div className="sidebar-footer">
                    <div className="user-avatar">LP</div>
                    <div>
                        <strong>Administrador</strong>
                        <small>Sistema de inventario</small>
                    </div>
                </div>
            </aside>

            <main className="main-content">
                <header className="topbar">
                    <div>
                        <span className="breadcrumb">TallerPro / {pagina}</span>
                        <h1>{pagina === 'Inicio' ? 'Panel de control' : pagina}</h1>
                    </div>
                    <div className="topbar-right">
                        <span className="status-dot"></span>
                        <span>Panel administrativo</span>
                    </div>
                </header>

                {error && (
                    <div className="content-card" style={{ color: '#dc2626', marginBottom: 15 }}>
                        {error}
                    </div>
                )}

                {mensaje && (
                    <div className="content-card" style={{ color: '#15803d', marginBottom: 15 }}>
                        {mensaje}
                    </div>
                )}

                {pagina === 'Inicio' && (
                    <section>
                        <div className="welcome">
                            <div>
                                <h2>¡Bienvenido a TallerPro!</h2>
                                <p>Administra las piezas, proveedores y movimientos de tu taller.</p>
                            </div>
                            <span className="welcome-icon">⚙️</span>
                        </div>

                        <div className="stats-grid">
                            <div className="stat-card">
                                <div className="stat-icon blue">▣</div>
                                <p>Total de productos</p>
                                <h2>{productos.length}</h2>
                                <small>Inventario registrado</small>
                            </div>

                            <div className="stat-card">
                                <div className="stat-icon green">♧</div>
                                <p>Proveedores</p>
                                <h2>{proveedores.length}</h2>
                                <small>Proveedores registrados</small>
                            </div>

                            <div className="stat-card">
                                <div className="stat-icon orange">⇄</div>
                                <p>Unidades disponibles</p>
                                <h2>{totalUnidades}</h2>
                                <small>Unidades en inventario</small>
                            </div>

                            <div className="stat-card">
                                <div className="stat-icon purple">⚙</div>
                                <p>Estado del sistema</p>
                                <h2 className="online">{error ? 'Error' : 'Activo'}</h2>
                                <small>Conexión con API</small>
                            </div>
                        </div>

                        <div className="content-card">
                            <div className="card-heading">
                                <div>
                                    <h2>Bienvenido a tu inventario</h2>
                                    <p>Selecciona un módulo para comenzar a trabajar.</p>
                                </div>
                            </div>

                            <div className="quick-actions">
                                <button onClick={() => cambiarPagina('Productos')}>
                                    <span>▣</span>
                                    <strong>Gestionar productos</strong>
                                    <small>Consultar y administrar piezas</small>
                                </button>

                                <button onClick={() => cambiarPagina('Proveedores')}>
                                    <span>♧</span>
                                    <strong>Gestionar proveedores</strong>
                                    <small>Consultar proveedores</small>
                                </button>

                                <button onClick={() => cambiarPagina('Movimientos')}>
                                    <span>⇄</span>
                                    <strong>Ver movimientos</strong>
                                    <small>Controlar entradas y salidas</small>
                                </button>
                            </div>
                        </div>
                    </section>
                )}

                {pagina === 'Productos' && (
                    <section className="content-card module-card">
                        <div className="card-heading">
                            <div>
                                <h2>Gestión de productos</h2>
                                <p>Administra las piezas de tu taller mecánico.</p>
                            </div>
                            <button onClick={nuevoProducto}>+ Nuevo producto</button>
                        </div>

                        {mostrarFormulario && (
                            <form onSubmit={guardarProducto} className="product-form">
                                <h3>{editando !== null ? 'Editar producto' : 'Registrar producto'}</h3>

                                <label>Nombre del producto</label>
                                <input name="nombre" value={formularioProducto.nombre}
                                    onChange={cambiarCampoProducto} required />

                                <label>Precio</label>
                                <input name="precio" type="number" min="0" step="0.01"
                                    value={formularioProducto.precio}
                                    onChange={cambiarCampoProducto} required />

                                <label>Cantidad</label>
                                <input name="cantidad" type="number" min="0"
                                    value={formularioProducto.cantidad}
                                    onChange={cambiarCampoProducto} required />

                                <label>Proveedor</label>
                                <select name="proveedorId" value={formularioProducto.proveedorId}
                                    onChange={cambiarCampoProducto} required>
                                    <option value="">Seleccionar proveedor</option>
                                    {proveedores.map(proveedor => (
                                        <option key={proveedor.id} value={proveedor.id}>
                                            {proveedor.nombre}
                                        </option>
                                    ))}
                                </select>

                                <div className="form-actions">
                                    <button type="submit">
                                        {editando !== null ? 'Guardar cambios' : 'Registrar producto'}
                                    </button>
                                    <button type="button" onClick={() => setMostrarFormulario(false)}>
                                        Cancelar
                                    </button>
                                </div>
                            </form>
                        )}

                        {cargando ? <p>Cargando productos...</p> : (
                            <div className="table-container">
                                <table>
                                    <thead>
                                        <tr>
                                            <th>ID</th>
                                            <th>Producto</th>
                                            <th>Precio</th>
                                            <th>Cantidad</th>
                                            <th>Proveedor</th>
                                            <th>Acciones</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {productos.map(producto => (
                                            <tr key={producto.id}>
                                                <td>{producto.id}</td>
                                                <td>{producto.nombre}</td>
                                                <td>RD$ {Number(producto.precio).toLocaleString('es-DO')}</td>
                                                <td>{producto.cantidad}</td>
                                                <td>
                                                    {proveedores.find(p => p.id === producto.proveedorId)?.nombre
                                                        || producto.proveedorId}
                                                </td>
                                                <td>
                                                    <button onClick={() => editarProducto(producto)}>Editar</button>
                                                    {' '}
                                                    <button onClick={() => eliminarProducto(producto.id)}>Eliminar</button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                                {productos.length === 0 && <p>No hay productos registrados.</p>}
                            </div>
                        )}
                    </section>
                )}

                {pagina === 'Proveedores' && (
                    <section className="content-card module-card">
                        <div className="card-heading">
                            <div>
                                <h2>Gestión de proveedores</h2>
                                <p>Administra los proveedores de tu taller mecánico.</p>
                            </div>
                            <button onClick={nuevoProveedor}>+ Nuevo proveedor</button>
                        </div>

                        {mostrarFormulario && (
                            <form onSubmit={guardarProveedor} className="product-form">
                                <h3>{editando !== null ? 'Editar proveedor' : 'Registrar proveedor'}</h3>

                                <label>Nombre del proveedor</label>
                                <input
                                    name="nombre"
                                    value={formularioProveedor.nombre}
                                    onChange={cambiarCampoProveedor}
                                    required
                                />

                                <label>Teléfono</label>
                                <input
                                    name="telefono"
                                    type="tel"
                                    value={formularioProveedor.telefono}
                                    onChange={cambiarCampoProveedor}
                                    required
                                />

                                <label>Correo electrónico</label>
                                <input
                                    name="correo"
                                    type="email"
                                    value={formularioProveedor.correo}
                                    onChange={cambiarCampoProveedor}
                                    required
                                />

                                <div className="form-actions">
                                    <button type="submit">
                                        {editando !== null ? 'Guardar cambios' : 'Registrar proveedor'}
                                    </button>
                                    <button type="button" onClick={() => setMostrarFormulario(false)}>
                                        Cancelar
                                    </button>
                                </div>
                            </form>
                        )}

                        {cargando ? <p>Cargando proveedores...</p> : (
                            <div className="table-container">
                                <table>
                                    <thead>
                                        <tr>
                                            <th>ID</th>
                                            <th>Nombre</th>
                                            <th>Teléfono</th>
                                            <th>Correo</th>
                                            <th>Acciones</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {proveedores.map(proveedor => (
                                            <tr key={proveedor.id}>
                                                <td>{proveedor.id}</td>
                                                <td>{proveedor.nombre}</td>
                                                <td>{proveedor.telefono}</td>
                                                <td>{proveedor.correo}</td>
                                                <td>
                                                    <button onClick={() => editarProveedor(proveedor)}>
                                                        Editar
                                                    </button>
                                                    {' '}
                                                    <button onClick={() => eliminarProveedor(proveedor.id)}>
                                                        Eliminar
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>

                                {proveedores.length === 0 && <p>No hay proveedores registrados.</p>}
                            </div>
                        )}
                    </section>
                )}

                {pagina === 'Movimientos' && (
                    <section className="content-card module-card">
                        <div className="card-heading">
                            <div>
                                <h2>Movimientos de inventario</h2>
                                <p>Registra entradas y salidas y consulta el historial.</p>
                            </div>
                            <button onClick={nuevoMovimiento}>+ Nuevo movimiento</button>
                        </div>

                        {mostrarFormulario && (
                            <form onSubmit={guardarMovimiento} className="product-form">
                                <h3>Registrar movimiento</h3>

                                <label>Producto</label>
                                <select
                                    name="productoId"
                                    value={formularioMovimiento.productoId}
                                    onChange={cambiarCampoMovimiento}
                                    required
                                >
                                    <option value="">Seleccionar producto</option>
                                    {productos.map(producto => (
                                        <option key={producto.id} value={producto.id}>
                                            {producto.nombre} - Existencia: {producto.cantidad}
                                        </option>
                                    ))}
                                </select>

                                <label>Tipo de movimiento</label>
                                <select
                                    name="tipo"
                                    value={formularioMovimiento.tipo}
                                    onChange={cambiarCampoMovimiento}
                                    required
                                >
                                    <option value="Entrada">Entrada</option>
                                    <option value="Salida">Salida</option>
                                </select>

                                <label>Cantidad</label>
                                <input
                                    name="cantidad"
                                    type="number"
                                    min="1"
                                    step="1"
                                    value={formularioMovimiento.cantidad}
                                    onChange={cambiarCampoMovimiento}
                                    required
                                />

                                <label>Observación</label>
                                <textarea
                                    name="observacion"
                                    value={formularioMovimiento.observacion}
                                    onChange={cambiarCampoMovimiento}
                                    placeholder="Descripción del movimiento (opcional)"
                                />

                                <div className="form-actions">
                                    <button type="submit">Registrar movimiento</button>
                                    <button
                                        type="button"
                                        onClick={() => setMostrarFormulario(false)}
                                    >
                                        Cancelar
                                    </button>
                                </div>
                            </form>
                        )}

                        <div className="table-container">
                            <table>
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Producto</th>
                                        <th>Tipo</th>
                                        <th>Cantidad</th>
                                        <th>Fecha</th>
                                        <th>Observación</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {movimientos.map(movimiento => (
                                        <tr key={movimiento.id}>
                                            <td>{movimiento.id}</td>
                                            <td>{movimiento.nombreProducto || movimiento.productoId}</td>
                                            <td>
                                                <span style={{
                                                    color: movimiento.tipo === 'Entrada' ? '#15803d' : '#dc2626',
                                                    fontWeight: 'bold'
                                                }}>
                                                    {movimiento.tipo}
                                                </span>
                                            </td>
                                            <td>{movimiento.cantidad}</td>
                                            <td>
                                                {movimiento.fecha
                                                    ? new Date(movimiento.fecha).toLocaleString('es-DO')
                                                    : 'Sin fecha'}
                                            </td>
                                            <td>{movimiento.observacion || '—'}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>

                            {movimientos.length === 0 && (
                                <p>No hay movimientos registrados todavía.</p>
                            )}
                        </div>
                    </section>
                )}

                <footer className="footer">
                    Sistema de Control de Inventario para Taller Mecánico
                    <span>Desarrollado por Leandro Pascual Mateo</span>
                </footer>
            </main>
        </div>
    )
}

export default App
