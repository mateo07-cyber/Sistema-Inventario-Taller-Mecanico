# Documento de requerimientos
## Sistema de Control de Inventario para Taller Mecánico (TallerPro)

**Tipo:** Proyecto final académico — Desarrollo de Software, ITLA  
**Autor:** Leandro Pascual Mateo  
**Backend:** ASP.NET Core Web API / C# / .NET 10  
**Base de datos:** SQL Server / Entity Framework Core  
**Frontend:** React 19 / Vite  
**Arquitectura:** Aplicación distribuida por capas  
**Rama de desarrollo:** develop

## 1. Descripción
TallerPro es una aplicación web para organizar los repuestos y materiales de un taller mecánico. Permite administrar productos y proveedores, consultar existencias y registrar entradas y salidas para mantener actualizado el inventario.

La aplicación se divide en un frontend React, una API ASP.NET Core y una base de datos SQL Server. El navegador se comunica con la API mediante HTTP y JSON; no accede directamente a la base de datos.

## 2. Objetivo general
Desarrollar un sistema que facilite el control de productos, proveedores y movimientos de inventario de un taller mecánico, manteniendo la información persistida y disponible desde una interfaz web.

## 3. Objetivos específicos
- Administrar productos y proveedores.
- Relacionar cada producto con un proveedor existente.
- Consultar precios y cantidades disponibles.
- Registrar entradas y salidas de productos.
- Actualizar existencias al registrar movimientos.
- Validar la información antes de guardarla.
- Aplicar separación de responsabilidades, arquitectura distribuida y programación orientada a objetos.

## 4. Alcance funcional
1. Productos: crear, listar, consultar por ID, actualizar y eliminar.
2. Proveedores: crear, listar, consultar por ID, actualizar y eliminar.
3. Relaciones: cada producto pertenece a un proveedor; un proveedor puede tener varios productos.
4. Inventario: consultar cantidades disponibles.
5. Movimientos: registrar entradas y salidas con producto, cantidad, fecha y observación.
6. Validaciones: impedir cantidades inválidas, productos inexistentes y salidas superiores al stock.
7. Interfaz web: navegar entre inicio, productos, proveedores y movimientos.

Fuera del alcance: facturación fiscal, nómina, contabilidad y conexión automática con suplidores externos.

## 5. Requerimientos funcionales

| Código | Requerimiento |
|---|---|
| RF-01 | Registrar productos con nombre, precio, cantidad y proveedor. |
| RF-02 | Listar y consultar productos por identificador. |
| RF-03 | Actualizar y eliminar productos. |
| RF-04 | Registrar, listar, consultar, actualizar y eliminar proveedores. |
| RF-05 | Verificar que el proveedor seleccionado exista. |
| RF-06 | Mostrar las existencias actuales de cada producto. |
| RF-07 | Registrar movimientos de tipo Entrada o Salida. |
| RF-08 | Aumentar el stock al registrar una Entrada. |
| RF-09 | Disminuir el stock al registrar una Salida válida. |
| RF-10 | Rechazar salidas que superen la existencia disponible. |
| RF-11 | Consultar el historial de movimientos. |
| RF-12 | Consumir la API desde React mediante HTTP/JSON. |

## 6. Requerimientos no funcionales
- Persistencia mediante SQL Server.
- Separación del código por responsabilidades.
- Comunicación frontend-backend mediante API REST.
- Validación de datos en el backend.
- Interfaz sencilla para el personal del taller.
- No publicar contraseñas ni secretos en el repositorio.
- Compilación automatizada de backend y frontend mediante GitHub Actions.

## 7. Modelo de datos
**Producto:** Id, Nombre, Precio, Cantidad y ProveedorId.  
**Proveedor:** Id, Nombre, Telefono y Correo.  
**MovimientoInventario:** Id, ProductoId, Tipo, Cantidad, Fecha y Observacion.

Relaciones:
- Un proveedor puede tener muchos productos.
- Cada producto está asociado a un proveedor.
- Un producto puede tener muchos movimientos.
- Cada movimiento corresponde a un producto.

## 8. Arquitectura distribuida y capas
- **Frontend React:** presenta pantallas y envía solicitudes HTTP.
- **API:** recibe solicitudes, valida modelos y devuelve respuestas HTTP.
- **Application:** contiene contratos, DTOs y servicios de los casos de uso.
- **Domain:** contiene entidades, contratos de repositorio, abstracciones y reglas del dominio.
- **Infrastructure:** contiene TallerMecanicoContext, Entity Framework Core y repositorios.
- **SQL Server:** almacena productos, proveedores y movimientos.

Flujo: React → API → Application → Domain/Infrastructure → SQL Server. La respuesta regresa desde la API al frontend.

## 9. Programación orientada a objetos
- **Clases y objetos:** Producto, Proveedor y MovimientoInventario.
- **Constructores:** controladores, servicios, repositorios y adaptadores reciben dependencias o datos mediante constructores.
- **Abstracción:** ElementoInventario define el método ObtenerDescripcion().
- **Herencia:** ProductoElementoInventario y ProveedorElementoInventario heredan de ElementoInventario.
- **Polimorfismo:** las dos clases derivadas implementan ObtenerDescripcion() con información distinta y pueden utilizarse mediante la clase base.
- **Sobrecarga:** MovimientoInventarioFactory.Crear() tiene una versión sin observación y otra que recibe observación.

Los adaptadores POO se mantienen separados de las entidades mapeadas por Entity Framework para evitar cambios innecesarios en el esquema.

## 10. Tecnologías
C#, ASP.NET Core Web API, .NET 10, Entity Framework Core, SQL Server, React, Vite, HTTP/JSON, Git y GitHub Actions.

## 11. Criterios de aceptación y estado

| Criterio | Estado |
|---|---|
| Conexión con SQL Server | Implementado; verificado localmente |
| Separación de capas | Implementado |
| API consumida por React | Implementado; verificado localmente |
| CRUD de productos | Implementado; probado |
| CRUD de proveedores | Implementado; repetir prueba completa para la demostración |
| Entradas y salidas | Implementado; probado |
| Actualización de existencias | Implementado; probado |
| Validación de stock insuficiente | Implementado; probado |
| Historial de movimientos | Implementado; probado |
| Conceptos POO | Ejemplos incorporados en Domain |
| Compilación .NET y React | Verificada localmente; nuevo CI pendiente |
| Instalación limpia en otro equipo | Documentada; pendiente prueba independiente |

## 12. Ejecución
Las instrucciones de configuración de base de datos y ejecución de API y frontend se encuentran en el README de la raíz.

## 13. Repositorio
https://github.com/mateo07-cyber/Sistema-Inventario-Taller-Mecanico
