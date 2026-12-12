# TallerPro — Sistema de Control de Inventario para Taller Mecánico

Aplicación web para administrar productos, proveedores y movimientos de inventario de un taller mecánico.

## Funcionalidades
- Crear, consultar, editar y eliminar productos y proveedores.
- Relacionar productos con sus proveedores.
- Registrar entradas y salidas de inventario.
- Actualizar existencias al registrar movimientos.
- Consultar el historial con producto, fecha y observación.
- Validar cantidades, productos y tipos de movimiento.

## Tecnologías
- Backend: C#, ASP.NET Core Web API y .NET 10.
- Persistencia: SQL Server y Entity Framework Core.
- Arquitectura: API, Application, Domain e Infrastructure.
- Frontend: React 19 y Vite.
- Comunicación: HTTP/JSON mediante API REST.
- Swagger para documentar endpoints en Development.

## Arquitectura

```text
React (navegador)
       | HTTP / JSON
       v
ASP.NET Core Web API
       v
Application (servicios, contratos y DTOs)
       v
Domain (entidades, reglas y contratos)
       v
Infrastructure (repositorios y EF Core)
       v
SQL Server
```

El frontend se ejecuta como cliente independiente y no se conecta directamente a SQL Server.

## Requisitos previos
- .NET SDK 10.
- Node.js 22 o superior y npm.
- SQL Server LocalDB o una instancia compatible.

## Configuración de base de datos
La cadena de conexión de desarrollo está en SistemaInventarioTallerMecanico.API/appsettings.json. El valor predeterminado utiliza (localdb)\MSSQLLocalDB y la base SistemaInventarioTallerMecanicoDB.

Para una instalación nueva:
1. Crear una base de datos llamada SistemaInventarioTallerMecanicoDB en SQL Server.
2. Ejecutar database/01_crear_tablas_base.sql dentro de esa base. El script crea Proveedores y Productos si todavía no existen.
3. Desde la carpeta raíz, ejecutar la migración de movimientos:

```powershell
dotnet tool install --global dotnet-ef
dotnet ef database update --project SistemaInventarioTallerMecanico.Infrastructure --startup-project SistemaInventarioTallerMecanico.API --context TallerMecanicoContext
```

Si dotnet-ef ya está instalado, no repetir el primer comando. Para otra instancia, configurar la cadena de conexión mediante User Secrets o variables de entorno; no publicar contraseñas en el repositorio.

## Ejecutar el backend
Desde la carpeta raíz:

```powershell
dotnet restore SistemaInventarioTallerMecanico.API.slnx
dotnet build SistemaInventarioTallerMecanico.API.slnx
dotnet run --launch-profile https --project .\SistemaInventarioTallerMecanico.API\SistemaInventarioTallerMecanico.API.csproj
```

- API HTTPS: https://localhost:7138
- Swagger: https://localhost:7138/swagger
- API HTTP: http://localhost:5243

## Ejecutar el frontend
En otra terminal:

```powershell
cd frontend
npm ci
npm run dev
```

Abrir http://localhost:5173. Vite redirige las solicitudes /api hacia la API HTTPS local.

Para compilar el frontend, ejecutar npm run build dentro de frontend.

## Endpoints principales

| Método | Ruta | Función |
|---|---|---|
| GET | /api/Productos | Listar productos |
| GET | /api/Productos/{id} | Consultar producto |
| POST | /api/Productos | Crear producto |
| PUT | /api/Productos/{id} | Actualizar producto |
| DELETE | /api/Productos/{id} | Eliminar producto |
| GET | /api/Proveedores | Listar proveedores |
| GET | /api/Proveedores/{id} | Consultar proveedor |
| POST | /api/Proveedores | Crear proveedor |
| PUT | /api/Proveedores/{id} | Actualizar proveedor |
| DELETE | /api/Proveedores/{id} | Eliminar proveedor |
| GET | /api/Movimientos | Consultar historial |
| GET | /api/Movimientos/{id} | Consultar movimiento |
| POST | /api/Movimientos | Registrar entrada o salida |

Ejemplo de solicitud:

```json
{
  "productoId": 2,
  "tipo": "Entrada",
  "cantidad": 5,
  "observacion": "Compra de repuestos"
}
```

Para una salida, usar tipo Salida. El sistema rechaza cantidades no positivas, tipos no permitidos, productos inexistentes y salidas superiores a la existencia. El cambio de stock y el movimiento se guardan con el mismo DbContext y en una única operación SaveChangesAsync.

## Programación orientada a objetos
- Clases y objetos: Producto, Proveedor y MovimientoInventario.
- Constructores: entidades, servicios, repositorios y adaptadores.
- Abstracción: ElementoInventario define ObtenerDescripcion().
- Herencia: ProductoElementoInventario y ProveedorElementoInventario heredan de ElementoInventario.
- Polimorfismo: ambas clases implementan ObtenerDescripcion() de forma distinta y pueden tratarse mediante la clase base.
- Sobrecarga: MovimientoInventarioFactory.Crear() ofrece una versión sin observación y otra con observación.

Los adaptadores POO se mantienen separados de las entidades persistidas para no alterar el esquema de Entity Framework Core.

## Documentación académica
- Documento de requerimientos: docs/REQUERIMIENTOS_PROYECTO_FINAL.md
- Guion de presentación: docs/PRESENTACION_PROYECTO_FINAL.md

## Compilación automatizada
GitHub Actions compila la solución .NET 10 y construye React en pushes a develop, main y ramas feature, y en solicitudes de extracción hacia develop o main.

## Autor
Leandro Pascual Mateo — Proyecto final de Desarrollo de Software, ITLA.

Repositorio: https://github.com/mateo07-cyber/Sistema-Inventario-Taller-Mecanico
