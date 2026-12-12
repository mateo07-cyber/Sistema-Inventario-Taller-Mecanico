using SistemaInventarioTallerMecanico.Domain.Entities;

namespace SistemaInventarioTallerMecanico.Domain.Abstractions;

// Clase abstracta para representar elementos del inventario sin acoplarlos a EF Core.
public abstract class ElementoInventario
{
    public int Id { get; }
    protected ElementoInventario(int id) => Id = id;
    public abstract string ObtenerDescripcion();
}

// Adaptador concreto: hereda de ElementoInventario y describe un producto real.
public sealed class ProductoElementoInventario : ElementoInventario
{
    private readonly Producto _producto;

    public ProductoElementoInventario(Producto producto) : base(producto.Id)
    {
        _producto = producto ?? throw new ArgumentNullException(nameof(producto));
    }

    public override string ObtenerDescripcion() =>
        $"Producto: {_producto.Nombre}. Existencia: {_producto.Cantidad}.";
}

// Adaptador concreto: implementa el mismo contrato de forma diferente.
public sealed class ProveedorElementoInventario : ElementoInventario
{
    private readonly Proveedor _proveedor;

    public ProveedorElementoInventario(Proveedor proveedor) : base(proveedor.Id)
    {
        _proveedor = proveedor ?? throw new ArgumentNullException(nameof(proveedor));
    }

    public override string ObtenerDescripcion() =>
        $"Proveedor: {_proveedor.Nombre}. Teléfono: {_proveedor.Telefono}.";
}

// El método recibe la clase base y funciona con cualquiera de sus clases derivadas.
public static class DescripcionElementoInventario
{
    public static IEnumerable<string> ObtenerDescripciones(
        IEnumerable<ElementoInventario> elementos) =>
        elementos.Select(elemento => elemento.ObtenerDescripcion());
}
