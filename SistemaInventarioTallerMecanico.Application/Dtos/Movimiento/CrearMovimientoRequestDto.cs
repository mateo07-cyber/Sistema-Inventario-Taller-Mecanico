using System.ComponentModel.DataAnnotations;

namespace SistemaInventarioTallerMecanico.Application.Dtos.Movimiento;

public class CrearMovimientoRequestDto
{
    [Range(1, int.MaxValue, ErrorMessage = "Debe seleccionar un producto válido.")]
    public int ProductoId { get; set; }

    [Required]
    [RegularExpression("^(Entrada|Salida)$", ErrorMessage = "El tipo debe ser Entrada o Salida.")]
    public string Tipo { get; set; } = "Entrada";

    [Range(1, int.MaxValue, ErrorMessage = "La cantidad debe ser mayor que cero.")]
    public int Cantidad { get; set; }

    [MaxLength(500, ErrorMessage = "La observación no puede superar 500 caracteres.")]
    public string? Observacion { get; set; }
}
