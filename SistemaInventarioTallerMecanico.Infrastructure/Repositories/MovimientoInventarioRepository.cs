using Microsoft.EntityFrameworkCore;
using SistemaInventarioTallerMecanico.Domain.Entities;
using SistemaInventarioTallerMecanico.Domain.Repository;
using SistemaInventarioTallerMecanico.Infrastructure.Context;

namespace SistemaInventarioTallerMecanico.Infrastructure.Repositories
{
    public class MovimientoInventarioRepository : IMovimientoInventarioRepository
    {
        private readonly TallerMecanicoContext _context;

        public MovimientoInventarioRepository(TallerMecanicoContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<MovimientoInventario>> ObtenerTodosAsync()
        {
            return await _context.Set<MovimientoInventario>()
                .Include(m => m.Producto)
                .ToListAsync();
        }

        public async Task<MovimientoInventario?> ObtenerPorIdAsync(int id)
        {
            return await _context.Set<MovimientoInventario>()
                .Include(m => m.Producto)
                .FirstOrDefaultAsync(m => m.Id == id);
        }

        public async Task<MovimientoInventario> CrearAsync(MovimientoInventario movimiento)
        {
            _context.Set<MovimientoInventario>().Add(movimiento);
            await _context.SaveChangesAsync();

            return movimiento;
        }
    }
}