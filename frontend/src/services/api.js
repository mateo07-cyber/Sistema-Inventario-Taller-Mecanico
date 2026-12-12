
const API_URL = 'http://localhost:5000/api'

export const api = {
    // PRODUCTOS
    async obtenerProductos() {
        const respuesta = await fetch(`${API_URL}/Productos`)
        if (!respuesta.ok) throw new Error('No se pudieron cargar los productos.')
        return await respuesta.json()
    },

    async crearProducto(producto) {
        const respuesta = await fetch(`${API_URL}/Productos`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(producto)
        })
        if (!respuesta.ok) throw new Error('No se pudo registrar el producto.')
        return respuesta.status === 204 ? null : await respuesta.json()
    },

    async actualizarProducto(id, producto) {
        const respuesta = await fetch(`${API_URL}/Productos/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(producto)
        })
        if (!respuesta.ok) throw new Error('No se pudo actualizar el producto.')
    },

    async eliminarProducto(id) {
        const respuesta = await fetch(`${API_URL}/Productos/${id}`, {
            method: 'DELETE'
        })
        if (!respuesta.ok) throw new Error('No se pudo eliminar el producto.')
    },

    // PROVEEDORES
    async obtenerProveedores() {
        const respuesta = await fetch(`${API_URL}/Proveedores`)
        if (!respuesta.ok) throw new Error('No se pudieron cargar los proveedores.')
        return await respuesta.json()
    },

    async crearProveedor(proveedor) {
        const respuesta = await fetch(`${API_URL}/Proveedores`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(proveedor)
        })
        if (!respuesta.ok) throw new Error('No se pudo registrar el proveedor.')
        return respuesta.status === 204 ? null : await respuesta.json()
    },

    async actualizarProveedor(id, proveedor) {
        const respuesta = await fetch(`${API_URL}/Proveedores/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(proveedor)
        })
        if (!respuesta.ok) throw new Error('No se pudo actualizar el proveedor.')
    },

    async eliminarProveedor(id) {
        const respuesta = await fetch(`${API_URL}/Proveedores/${id}`, {
            method: 'DELETE'
        })
        if (!respuesta.ok) throw new Error('No se pudo eliminar el proveedor.')
    }
}
