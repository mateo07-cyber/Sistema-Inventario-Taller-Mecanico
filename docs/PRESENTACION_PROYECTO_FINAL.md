# Guion de presentación — TallerPro
## Sistema de Control de Inventario para Taller Mecánico

**Duración sugerida:** 5 a 8 minutos  
**Autor:** Leandro Pascual Mateo — ITLA

## Diapositiva 1. Portada
**Sistema de Control de Inventario para Taller Mecánico (TallerPro)**

Tecnologías: C#, ASP.NET Core Web API, .NET 10, SQL Server, Entity Framework Core y React.

**Qué decir:**  
“Este proyecto consiste en una aplicación para ayudar a un taller mecánico a organizar sus repuestos, proveedores y movimientos de inventario.”

## Diapositiva 2. Problema y solución
**Problema:** llevar el inventario manualmente puede provocar errores en las cantidades, pérdida de información y dificultad para saber qué piezas están disponibles.

**Solución:** TallerPro centraliza productos y proveedores, muestra existencias y registra entradas y salidas.

**Qué decir:**  
“La idea es que el taller tenga la información organizada y pueda saber qué piezas tiene disponibles sin depender de apuntes manuales.”

## Diapositiva 3. Funcionalidades
- Crear, consultar, editar y eliminar productos.
- Administrar proveedores.
- Asociar productos con proveedores.
- Consultar cantidades y precios.
- Registrar entradas y salidas.
- Actualizar automáticamente las existencias.
- Consultar el historial de movimientos.

**Qué decir:**  
“El sistema registra cada entrada o salida y actualiza la cantidad disponible.”

## Diapositiva 4. Entidades y relaciones
- Producto: nombre, precio, cantidad y proveedor.
- Proveedor: nombre, teléfono y correo.
- MovimientoInventario: producto, tipo, cantidad, fecha y observación.

Un proveedor puede estar relacionado con varios productos y un producto puede tener varios movimientos.

**Qué decir:**  
“Estas entidades representan la información principal del taller y sus relaciones se reflejan en la base de datos.”

## Diapositiva 5. Arquitectura distribuida y capas
- Frontend React: interfaz del usuario.
- API: recibe solicitudes HTTP.
- Application: servicios, contratos y DTOs.
- Domain: entidades y reglas del negocio.
- Infrastructure: repositorios y Entity Framework Core.
- SQL Server: almacenamiento de información.

**Qué decir:**  
“El frontend no se conecta directamente a la base de datos. Envía solicitudes a la API, y la API trabaja con las capas internas para consultar o guardar la información.”

## Diapositiva 6. Programación orientada a objetos
- Clases y objetos: Producto, Proveedor y MovimientoInventario.
- Constructores: inicializan objetos y reciben dependencias.
- Abstracción: ElementoInventario define un método común.
- Herencia: ProductoElementoInventario y ProveedorElementoInventario heredan de ElementoInventario.
- Polimorfismo: cada clase derivada ofrece su propia descripción.
- Sobrecarga: MovimientoInventarioFactory.Crear() permite crear un movimiento con o sin observación.

**Qué decir:**  
“Estos conceptos permiten organizar y reutilizar el código. Dos tipos de elementos comparten una clase abstracta, pero cada uno genera su propia descripción.”

## Diapositiva 7. Base de datos y flujo
La información se almacena en SQL Server usando Entity Framework Core.

Flujo:
1. El usuario realiza una acción en React.
2. React envía una solicitud HTTP a la API.
3. El controlador recibe la solicitud.
4. El servicio valida y ejecuta la operación.
5. El repositorio guarda o consulta la información.
6. La API devuelve el resultado a React.

**Qué decir:**  
“Cada capa tiene una responsabilidad y la información queda almacenada en la base de datos.”

## Diapositiva 8. Demostración en vivo
1. Consultar proveedores.
2. Crear un proveedor de prueba.
3. Crear un producto asociado a ese proveedor.
4. Editar el producto.
5. Registrar una entrada y comprobar que aumenta el stock.
6. Registrar una salida y comprobar que disminuye el stock.
7. Intentar una salida superior a la existencia y mostrar la validación.
8. Consultar el historial de movimientos.

Usar registros de prueba y no eliminar datos reales del taller.

## Diapositiva 9. Conclusión
“Con este proyecto pude aplicar los conocimientos de programación orientada a objetos, conexión a bases de datos, separación de capas y arquitectura distribuida. También desarrollé una solución para una necesidad real de un taller mecánico, facilitando el control de sus productos, proveedores y existencias.”

## Repositorio
https://github.com/mateo07-cyber/Sistema-Inventario-Taller-Mecanico

## Recomendación
Antes de grabar o presentar, iniciar SQL Server, ejecutar la API y abrir React. Probar las operaciones con datos de demostración y verificar que el historial muestre las entradas y salidas.
