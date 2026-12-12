using SistemaInventarioTallerMecanico.Domain.Entities;

namespace SistemaInventarioTallerMecanico.Domain.Factories;

public static class MovimientoInventarioFactory
{
    // Sobrecarga 1: crea un movimiento sin observación.
    public static MovimientoInventario Crear(int productoId, string tipo, int cantidad) =>
        Crear(productoId, tipo, cantidad, null);

    // Sobrecarga 2: permite incluir una observación.
    public static MovimientoInventario Crear(
        int productoId,
        string tipo,
        int cantidad,
        string? observacion)
    {
        if (productoId <= 0)
            throw new ArgumentException("Debe seleccionar un producto válido.", nameof(productoId));

        if (cantidad <= 0)
            throw new ArgumentException("La cantidad debe ser mayor que cero.", nameof(cantidad));

        if (tipo is not ("Entrada" or "Salida"))
            throw new ArgumentException("El tipo debe ser Entrada o Salida.", nameof(tipo));

        return new MovimientoInventario
        {
            ProductoId = productoId,
            Tipo = tipo,
            Cantidad = cantidad,
            Fecha = DateTime.Now,
            Observacion = string.IsNullOrWhiteSpace(observacion) ? null : observacion.Trim()
        };
    }
}
