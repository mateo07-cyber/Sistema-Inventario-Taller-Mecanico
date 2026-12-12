using SistemaInventarioTallerMecanico.Domain.Entities;

namespace SistemaInventarioTallerMecanico.Domain.Repository
{
    public interface IMovimientoInventarioRepository
    {
        Task<IEnumerable<MovimientoInventario>> ObtenerTodosAsync();

        Task<MovimientoInventario?> ObtenerPorIdAsync(int id);

        Task<MovimientoInventario> CrearAsync(MovimientoInventario movimiento);
    }
}