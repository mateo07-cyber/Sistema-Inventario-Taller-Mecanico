# Documento de requerimientos
## Sistema de Control de Inventario para Taller Mecánico

**Tipo de proyecto:** Proyecto final académico  
**Área:** Desarrollo de Software  
**Arquitectura propuesta:** Aplicación distribuida por capas  
**Backend:** ASP.NET Core Web API con C# y .NET  
**Base de datos:** SQL Server mediante Entity Framework Core  
**Frontend previsto:** React  
**Rama de trabajo:** `feature/capa-servicio`

## 1. Idea del proyecto

El Sistema de Control de Inventario para Taller Mecánico es una aplicación que permitirá organizar y controlar los repuestos y materiales utilizados en un taller. Su finalidad es sustituir el registro manual, reducir errores al contar las piezas y facilitar la consulta de las existencias y los proveedores.

El sistema estará compuesto por una API que procesa las operaciones y un frontend web desde el cual el personal podrá consultar y administrar la información.

## 2. Objetivo general

Desarrollar un sistema que permita administrar los productos del inventario y sus proveedores, manteniendo la información almacenada en una base de datos y disponible mediante una aplicación web.

## 3. Objetivos específicos

- Registrar, consultar, modificar y eliminar productos.
- Registrar y administrar proveedores.
- Relacionar cada producto con su proveedor.
- Consultar las cantidades disponibles y los precios.
- Incorporar el registro de entradas y salidas de inventario como funcionalidad del sistema.
- Validar los datos antes de guardarlos.
- Separar las responsabilidades del sistema en capas.
- Permitir que el frontend se comunique con el backend mediante solicitudes HTTP a una API.

## 4. Alcance funcional

### Funcionalidades principales

1. **Productos:** crear, listar, consultar por identificador, actualizar y eliminar productos.
2. **Proveedores:** registrar, listar, consultar, actualizar y eliminar proveedores.
3. **Relación producto-proveedor:** asociar cada producto con un proveedor existente.
4. **Inventario:** mostrar la cantidad disponible de cada producto.
5. **Movimientos (ampliación prevista):** registrar entradas y salidas, indicando producto, cantidad, fecha y observación.
6. **Interfaz web (pendiente de integración):** ofrecer pantallas para administrar productos y proveedores y consultar existencias.

### Fuera del alcance inicial

La primera versión no contempla facturación fiscal, nómina, contabilidad ni conexión con sistemas externos de suplidores.

## 5. Requerimientos funcionales

| Código | Requerimiento |
|---|---|
| RF-01 | El sistema permitirá registrar productos con nombre, precio, cantidad y proveedor. |
| RF-02 | El sistema permitirá consultar todos los productos. |
| RF-03 | El sistema permitirá consultar un producto por su identificador. |
| RF-04 | El sistema permitirá actualizar los datos de un producto. |
| RF-05 | El sistema permitirá eliminar un producto. |
| RF-06 | El sistema permitirá registrar y administrar proveedores. |
| RF-07 | El sistema validará que el precio sea mayor que cero y que la cantidad no sea negativa. |
| RF-08 | El sistema verificará que el proveedor seleccionado exista. |
| RF-09 | El sistema permitirá consultar la existencia disponible de los productos. |
| RF-10 | El sistema deberá permitir registrar entradas y salidas de inventario en la ampliación correspondiente. |
| RF-11 | El frontend consumirá los endpoints de la API para mostrar y gestionar los datos. |

## 6. Requerimientos no funcionales

- **Persistencia:** los datos se almacenarán en SQL Server.
- **Mantenibilidad:** el código estará organizado en proyectos y capas con responsabilidades definidas.
- **Interoperabilidad:** el frontend se comunicará con la API mediante HTTP y JSON.
- **Validación:** se validarán los datos de entrada para evitar registros incorrectos.
- **Usabilidad:** la interfaz deberá ser clara y sencilla para el personal del taller.
- **Seguridad básica:** la cadena de conexión y otros valores sensibles no deberán publicarse en el repositorio.

## 7. Diseño preliminar

### Entidades principales

- **Producto:** Id, Nombre, Precio, Cantidad y ProveedorId.
- **Proveedor:** Id, Nombre, Telefono y Correo.
- **MovimientoInventario (previsto):** Id, ProductoId, TipoMovimiento, Cantidad, Fecha y Observacion.
- **EntidadBase (propuesta para aplicar abstracción):** identificador común y método abstracto para obtener una descripción.

### Relaciones

- Un proveedor puede estar relacionado con muchos productos.
- Cada producto pertenece a un proveedor.
- Un producto podrá tener muchos movimientos de inventario.
- Cada movimiento corresponde a un producto.

### Diagrama preliminar

```mermaid
classDiagram
    class Proveedor {
      +int Id
      +string Nombre
      +string Telefono
      +string Correo
      +List~Producto~ Productos
    }
    class Producto {
      +int Id
      +string Nombre
      +decimal Precio
      +int Cantidad
      +int ProveedorId
    }
    class MovimientoInventario {
      +int Id
      +int ProductoId
      +string TipoMovimiento
      +int Cantidad
      +DateTime Fecha
      +string Observacion
    }
    Proveedor "1" --> "0..*" Producto
    Producto "1" --> "0..*" MovimientoInventario
```

## 8. Arquitectura y separación de capas

La solución actual está organizada en los siguientes proyectos:

- **API:** recibe las solicitudes HTTP, expone los controladores y configura la aplicación.
- **Application:** contiene los servicios, contratos y DTOs que implementan los casos de uso.
- **Domain:** contiene las entidades del negocio y las interfaces de repositorio.
- **Infrastructure:** contiene el contexto de Entity Framework Core y las implementaciones de acceso a datos.

La arquitectura será distribuida porque el frontend React se ejecutará como cliente independiente y se comunicará con el backend ASP.NET Core Web API a través de HTTP. La API accederá a SQL Server por medio de Infrastructure y Entity Framework Core.

## 9. Implementación inicial y programación orientada a objetos

La rama de trabajo ya contiene entidades Producto y Proveedor, contratos de repositorio y servicio, servicios de aplicación, repositorios, contexto de Entity Framework Core y controladores para productos y proveedores.

Para completar y demostrar los conceptos de POO solicitados se planifica:

- **Clases normales:** Producto, Proveedor y MovimientoInventario.
- **Constructores:** agregar constructores explícitos cuando sean necesarios para inicializar los objetos con datos válidos.
- **Clase abstracta:** incorporar una clase base de dominio, por ejemplo EntidadInventario, con un método abstracto ObtenerDescripcion().
- **Herencia y polimorfismo:** hacer que las entidades concretas hereden de la clase base e implementen ObtenerDescripcion().
- **Sobrecarga:** incorporar dos firmas para una operación del dominio, por ejemplo RegistrarMovimiento(productoId, cantidad) y RegistrarMovimiento(productoId, cantidad, observacion), delegando ambas en una implementación común.

Estas incorporaciones deben realizarse después de revisar las dependencias de Entity Framework Core y probar que las migraciones y operaciones CRUD continúan funcionando.

## 10. Tecnologías

- C# y ASP.NET Core Web API.
- .NET y Entity Framework Core.
- SQL Server.
- React para la interfaz web.
- HTTP/JSON para la comunicación entre frontend y backend.
- Git y GitHub para el control de versiones.

## 11. Criterios de aceptación

- La API inicia correctamente y expone sus endpoints.
- La aplicación puede conectarse a SQL Server.
- Los CRUD de productos y proveedores funcionan y persisten los cambios.
- Las validaciones impiden datos no permitidos.
- Las capas mantienen sus responsabilidades separadas.
- El frontend React consume la API y permite operar con los datos.
- Se demuestra en código el uso de clases normales, constructores, abstracción, herencia, polimorfismo y sobrecarga.
- Se entrega una presentación que explique el diseño, la arquitectura y los conceptos de POO.

## 12. Estado de avance

Este documento describe el alcance completo del proyecto final. En la rama indicada ya existe una base de backend distribuida por capas, conexión configurada a SQL Server y operaciones para productos y proveedores. El frontend React, el módulo de movimientos y la demostración explícita de abstracción y sobrecarga deben verificarse o completarse antes de presentar el proyecto como terminado.

## 13. Repositorio

[Repositorio público del proyecto](https://github.com/mateo07-cyber/Sistema-Inventario-Taller-Mecanico/tree/feature/capa-servicio)
