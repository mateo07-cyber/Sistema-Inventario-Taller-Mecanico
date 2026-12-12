using Microsoft.AspNetCore.Mvc;
using SistemaInventarioTallerMecanico.Application.Contract;
using SistemaInventarioTallerMecanico.Application.Dtos.Movimiento;
using SistemaInventarioTallerMecanico.Domain.Entities;

namespace SistemaInventarioTallerMecanico.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class MovimientosController : ControllerBase
    {
        private readonly IMovimientoInventarioService _service;

        public MovimientosController(IMovimientoInventarioService service)
        {
            _service = service;
        }

        [HttpGet]
        public async Task<IActionResult> ObtenerTodos()
        {
            var movimientos = await _service.ObtenerTodosAsync();

            var resultado = movimientos.Select(m => new MovimientoInventarioDto
            {
                Id = m.Id,
                ProductoId = m.ProductoId,
                Tipo = m.Tipo,
                Cantidad = m.Cantidad,
                Fecha = m.Fecha,
                Observacion = m.Observacion,
                NombreProducto = m.Producto?.Nombre
            });

            return Ok(resultado);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> ObtenerPorId(int id)
        {
            var movimiento = await _service.ObtenerPorIdAsync(id);

            if (movimiento == null)
                return NotFound("Movimiento no encontrado.");

            var resultado = new MovimientoInventarioDto
            {
                Id = movimiento.Id,
                ProductoId = movimiento.ProductoId,
                Tipo = movimiento.Tipo,
                Cantidad = movimiento.Cantidad,
                Fecha = movimiento.Fecha,
                Observacion = movimiento.Observacion,
                NombreProducto = movimiento.Producto?.Nombre
            };

            return Ok(resultado);
        }

        [HttpPost]
        public async Task<IActionResult> Crear(MovimientoInventario movimiento)
        {
            try
            {
                var creado = await _service.CrearAsync(movimiento);

                return CreatedAtAction(
                    nameof(ObtenerPorId),
                    new { id = creado.Id },
                    creado);
            }
            catch (ArgumentException ex)
            {
                return BadRequest(ex.Message);
            }
        }
    }
}