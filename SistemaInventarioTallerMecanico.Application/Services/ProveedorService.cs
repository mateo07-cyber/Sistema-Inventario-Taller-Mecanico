
using SistemaInventarioTallerMecanico.Application.Contract;
using SistemaInventarioTallerMecanico.Application.Dtos.Proveedor;
using SistemaInventarioTallerMecanico.Domain.Entities;
using SistemaInventarioTallerMecanico.Domain.Repository;

namespace SistemaInventarioTallerMecanico.Application.Services
{
    public class ProveedorService : IProveedorService
    {
        private readonly IProveedorRepository _proveedorRepository;

        public ProveedorService(IProveedorRepository proveedorRepository)
        {
            _proveedorRepository = proveedorRepository;
        }

        // Obtener todos los proveedores
        public async Task<IEnumerable<ProveedorDto>> ObtenerTodosAsync()
        {
            var proveedores = await _proveedorRepository.ObtenerTodosAsync();

            return proveedores.Select(MapearDto).ToList();
        }

        // Obtener un proveedor por su ID
        public async Task<ProveedorDto?> ObtenerPorIdAsync(int id)
        {
            if (id <= 0)
                return null;

            var proveedor = await _proveedorRepository.ObtenerPorIdAsync(id);

            return proveedor is null ? null : MapearDto(proveedor);
        }

        // Crear un proveedor
        public async Task<ProveedorDto> CrearAsync(ProveedorDto dto)
        {
            if (!EsValido(dto))
                throw new ArgumentException(
                    "Los datos del proveedor son inválidos.");

            var proveedor = new Proveedor
            {
                Nombre = dto.Nombre.Trim(),
                Telefono = dto.Telefono.Trim(),
                Correo = dto.Correo.Trim().ToLowerInvariant()
            };

            var creado = await _proveedorRepository.CrearAsync(proveedor);

            return MapearDto(creado);
        }

        // Actualizar un proveedor
        public async Task<bool> ActualizarAsync(int id, ProveedorDto dto)
        {
            if (id <= 0 || !EsValido(dto))
                return false;

            var proveedor = await _proveedorRepository.ObtenerPorIdAsync(id);

            if (proveedor is null)
                return false;

            proveedor.Nombre = dto.Nombre.Trim();
            proveedor.Telefono = dto.Telefono.Trim();
            proveedor.Correo = dto.Correo.Trim().ToLowerInvariant();

            return await _proveedorRepository.ActualizarAsync(proveedor);
        }

        // Eliminar un proveedor
        public async Task<bool> EliminarAsync(int id)
        {
            if (id <= 0)
                return false;

            var proveedor = await _proveedorRepository.ObtenerPorIdAsync(id);

            if (proveedor is null)
                return false;

            return await _proveedorRepository.EliminarAsync(id);
        }

        // Validar los datos del proveedor
        private static bool EsValido(ProveedorDto dto)
        {
            if (dto is null)
                return false;

            if (string.IsNullOrWhiteSpace(dto.Nombre) ||
                string.IsNullOrWhiteSpace(dto.Telefono) ||
                string.IsNullOrWhiteSpace(dto.Correo))
            {
                return false;
            }

            if (dto.Nombre.Trim().Length > 100 ||
                dto.Telefono.Trim().Length > 20 ||
                dto.Correo.Trim().Length > 150)
            {
                return false;
            }

            return dto.Correo.Contains("@") &&
                   dto.Correo.Contains(".");
        }

        // Convertir entidad Proveedor a ProveedorDto
        private static ProveedorDto MapearDto(Proveedor proveedor)
        {
            return new ProveedorDto
            {
                Id = proveedor.Id,
                Nombre = proveedor.Nombre,
                Telefono = proveedor.Telefono,
                Correo = proveedor.Correo
            };
        }
    }
}
