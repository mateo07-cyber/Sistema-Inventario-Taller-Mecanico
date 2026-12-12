using SistemaInventarioTallerMecanico.Domain.Entities;

namespace SistemaInventarioTallerMecanico.Domain.Abstractions;

public abstract class ElementoInventario
{
    public int Id { get; }

    protected ElementoInventario(int id) => Id = id;

    public abstract string ObtenerDescripcion();
}

public sealed class ProductoElementoInventario : ElementoInventario
{
    private readonly Producto _producto;

    public ProductoElementoInventario(Producto producto) : base(producto?.Id ?? 0)
    {
        _producto = producto ?? throw new ArgumentNullException(nameof(producto));
    }

    public override string ObtenerDescripcion() =>
        $"Producto: {_producto.Nombre}. Existencia: {_producto.Cantidad}.";
}

public sealed class ProveedorElementoInventario : ElementoInventario
{
    private readonly Proveedor _proveedor;

    public ProveedorElementoInventario(Proveedor proveedor) : base(proveedor?.Id ?? 0)
    {
        _proveedor = proveedor ?? throw new ArgumentNullException(nameof(proveedor));
    }

    public override string ObtenerDescripcion() =>
        $"Proveedor: {_proveedor.Nombre}. Teléfono: {_proveedor.Telefono}.";
}

public static class DescripcionElementoInventario
{
    public static IEnumerable<string> ObtenerDescripciones(
        IEnumerable<ElementoInventario> elementos)
    {
        ArgumentNullException.ThrowIfNull(elementos);
        return elementos.Select(elemento => elemento.ObtenerDescripcion()).ToList();
    }
}
