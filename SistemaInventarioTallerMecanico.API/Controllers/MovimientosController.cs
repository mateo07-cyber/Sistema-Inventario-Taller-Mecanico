using Microsoft.AspNetCore.Mvc;
using SistemaInventarioTallerMecanico.Application.Contract;
using SistemaInventarioTallerMecanico.Application.Dtos.Movimiento;
using SistemaInventarioTallerMecanico.Domain.Factories;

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
        public async Task<ActionResult<IEnumerable<MovimientoInventarioDto>>> ObtenerTodos()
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

        [HttpGet("{id:int}")]
        public async Task<ActionResult<MovimientoInventarioDto>> ObtenerPorId(int id)
        {
            if (id <= 0)
                return BadRequest("El identificador debe ser mayor que cero.");

            var movimiento = await _service.ObtenerPorIdAsync(id);
            if (movimiento is null)
                return NotFound("Movimiento no encontrado.");

            return Ok(new MovimientoInventarioDto
            {
                Id = movimiento.Id,
                ProductoId = movimiento.ProductoId,
                Tipo = movimiento.Tipo,
                Cantidad = movimiento.Cantidad,
                Fecha = movimiento.Fecha,
                Observacion = movimiento.Observacion,
                NombreProducto = movimiento.Producto?.Nombre
            });
        }

        [HttpPost]
        public async Task<ActionResult<MovimientoInventarioDto>> Crear(
            [FromBody] CrearMovimientoRequestDto solicitud)
        {
            try
            {
                var movimiento = string.IsNullOrWhiteSpace(solicitud.Observacion)
                    ? MovimientoInventarioFactory.Crear(
                        solicitud.ProductoId, solicitud.Tipo, solicitud.Cantidad)
                    : MovimientoInventarioFactory.Crear(
                        solicitud.ProductoId, solicitud.Tipo,
                        solicitud.Cantidad, solicitud.Observacion);

                var creado = await _service.CrearAsync(movimiento);
                var respuesta = new MovimientoInventarioDto
                {
                    Id = creado.Id,
                    ProductoId = creado.ProductoId,
                    Tipo = creado.Tipo,
                    Cantidad = creado.Cantidad,
                    Fecha = creado.Fecha,
                    Observacion = creado.Observacion,
                    NombreProducto = creado.Producto?.Nombre
                };

                return CreatedAtAction(nameof(ObtenerPorId),
                    new { id = creado.Id }, respuesta);
            }
            catch (ArgumentException ex)
            {
                return BadRequest(ex.Message);
            }
        }
    }
}