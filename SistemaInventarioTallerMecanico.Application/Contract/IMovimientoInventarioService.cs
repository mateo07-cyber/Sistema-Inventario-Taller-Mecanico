using SistemaInventarioTallerMecanico.Domain.Entities;

namespace SistemaInventarioTallerMecanico.Application.Contract
{
    public interface IMovimientoInventarioService
    {
        Task<IEnumerable<MovimientoInventario>> ObtenerTodosAsync();

        Task<MovimientoInventario?> ObtenerPorIdAsync(int id);

        Task<MovimientoInventario> CrearAsync(MovimientoInventario movimiento);
    }
}