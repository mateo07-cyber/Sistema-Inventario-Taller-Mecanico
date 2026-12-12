using SistemaInventarioTallerMecanico.Application.Contract;
using SistemaInventarioTallerMecanico.Domain.Entities;
using SistemaInventarioTallerMecanico.Domain.Repository;

namespace SistemaInventarioTallerMecanico.Application.Services
{
    public class MovimientoInventarioService : IMovimientoInventarioService
    {
        private readonly IMovimientoInventarioRepository _repository;
        private readonly IProductoRepository _productoRepository;

        public MovimientoInventarioService(
            IMovimientoInventarioRepository repository,
            IProductoRepository productoRepository)
        {
            _repository = repository;
            _productoRepository = productoRepository;
        }

        public async Task<IEnumerable<MovimientoInventario>> ObtenerTodosAsync() =>
            await _repository.ObtenerTodosAsync();

        public async Task<MovimientoInventario?> ObtenerPorIdAsync(int id)
        {
            if (id <= 0)
                return null;

            return await _repository.ObtenerPorIdAsync(id);
        }

        public async Task<MovimientoInventario> CrearAsync(
            MovimientoInventario movimiento)
        {
            if (movimiento is null)
                throw new ArgumentException("La solicitud de movimiento es obligatoria.");

            if (movimiento.Cantidad <= 0)
                throw new ArgumentException("La cantidad debe ser mayor que cero.");

            if (movimiento.Tipo is not ("Entrada" or "Salida"))
                throw new ArgumentException("El tipo debe ser Entrada o Salida.");

            var producto = await _productoRepository.ObtenerPorIdAsync(movimiento.ProductoId);
            if (producto is null)
                throw new ArgumentException("El producto no existe.");

            if (movimiento.Tipo == "Entrada")
            {
                producto.Cantidad += movimiento.Cantidad;
            }
            else
            {
                if (producto.Cantidad < movimiento.Cantidad)
                    throw new ArgumentException("No hay suficientes unidades en inventario.");

                producto.Cantidad -= movimiento.Cantidad;
            }

            // Ambos repositorios comparten el mismo DbContext por el registro Scoped.
            // SaveChangesAsync del repositorio de movimientos guarda ambas modificaciones
            // dentro de la misma transacción de EF Core.
            movimiento.Fecha = DateTime.Now;
            return await _repository.CrearAsync(movimiento);
        }
    }
}