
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

        public async Task<IEnumerable<MovimientoInventario>> ObtenerTodosAsync()
        {
            return await _repository.ObtenerTodosAsync();
        }

        public async Task<MovimientoInventario?> ObtenerPorIdAsync(int id)
        {
            return await _repository.ObtenerPorIdAsync(id);
        }

        public async Task<MovimientoInventario> CrearAsync(
            MovimientoInventario movimiento)
        {
            if (movimiento.Cantidad <= 0)
                throw new ArgumentException(
                    "La cantidad debe ser mayor que cero.");

            if (movimiento.Tipo != "Entrada" &&
                movimiento.Tipo != "Salida")
                throw new ArgumentException(
                    "El tipo debe ser Entrada o Salida.");

            var producto = await _productoRepository
                .ObtenerPorIdAsync(movimiento.ProductoId);

            if (producto == null)
                throw new ArgumentException(
                    "El producto no existe.");

            if (movimiento.Tipo == "Entrada")
            {
                producto.Cantidad += movimiento.Cantidad;
            }
            else
            {
                if (producto.Cantidad < movimiento.Cantidad)
                    throw new ArgumentException(
                        "No hay suficientes unidades en inventario.");

                producto.Cantidad -= movimiento.Cantidad;
            }

            await _productoRepository.ActualizarAsync(producto);

            movimiento.Fecha = DateTime.Now;

            return await _repository.CrearAsync(movimiento);
        }
    }
}
