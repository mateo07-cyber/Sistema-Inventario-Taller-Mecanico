# Guion de presentación del proyecto final
## Sistema de Control de Inventario para Taller Mecánico

**Duración sugerida:** 5 a 8 minutos

## Diapositiva 1. Portada

**Sistema de Control de Inventario para Taller Mecánico**

Proyecto final de Desarrollo de Software  
Autor: Leandro Pascual Mateo  
Tecnologías: C#, ASP.NET Core, SQL Server, Entity Framework Core y React.

**Qué explicar:**  
“Este proyecto consiste en desarrollar un sistema para ayudar a un taller mecánico a llevar el control de sus repuestos, productos y proveedores.”

## Diapositiva 2. Problema y solución

**Problema:** en algunos talleres el inventario se lleva manualmente, lo que puede provocar errores en las cantidades, pérdida de información y dificultad para saber qué piezas están disponibles.

**Solución:** una aplicación que centraliza los productos y proveedores, permite consultar existencias y facilita las operaciones del inventario.

**Qué explicar:**  
“La idea es que el taller tenga la información organizada en un solo lugar y pueda consultar rápidamente qué productos tiene disponibles.”

## Diapositiva 3. Funcionalidades

- Registrar, consultar, editar y eliminar productos.
- Registrar y administrar proveedores.
- Relacionar productos con sus proveedores.
- Consultar cantidades y precios.
- Registrar entradas y salidas de inventario como parte de la ampliación.

**Qué explicar:**  
“Las funciones principales permiten administrar los productos y proveedores. También se contempla el control de entradas y salidas para mantener actualizadas las existencias.”

## Diapositiva 4. Diseño y entidades

**Entidades principales:**

- Producto: nombre, precio, cantidad y proveedor.
- Proveedor: nombre, teléfono y correo.
- MovimientoInventario: tipo, cantidad, fecha y observación.

**Relaciones:**

- Un proveedor puede suministrar varios productos.
- Un producto puede tener varios movimientos de inventario.

**Qué explicar:**  
“Antes de programar se identifican las entidades y cómo se relacionan. Esto ayuda a organizar la base de datos y el código.”

## Diapositiva 5. Arquitectura distribuida y capas

**API:** recibe las solicitudes del frontend.  
**Application:** contiene los servicios y reglas de los casos de uso.  
**Domain:** representa las entidades y contratos del negocio.  
**Infrastructure:** conecta con SQL Server y ejecuta las operaciones de persistencia.  
**Frontend React:** interfaz independiente que se comunica con la API por HTTP y JSON.

**Qué explicar:**  
“Separamos el proyecto en capas para que cada parte tenga una responsabilidad. El frontend no accede directamente a la base de datos: se comunica con la API, y la API trabaja con las demás capas.”

## Diapositiva 6. Programación orientada a objetos

- **Clases normales:** Producto y Proveedor representan elementos reales del taller.
- **Atributos:** guardan datos como nombre, precio, cantidad y teléfono.
- **Métodos:** realizan operaciones sobre los objetos.
- **Constructores:** permiten inicializar objetos con sus datos.
- **Clase abstracta:** una clase base puede definir un método común que las entidades concretas deben implementar.
- **Herencia:** las clases concretas reutilizan los elementos de la clase base.
- **Polimorfismo:** cada entidad puede ofrecer su propia implementación del método abstracto.
- **Sobrecarga:** una operación puede tener varias firmas, por ejemplo registrar un movimiento con o sin observación.

**Qué explicar:**  
“Los conceptos de POO ayudan a que el código sea reutilizable y esté mejor organizado. La abstracción permite definir comportamientos comunes y la sobrecarga permite realizar una operación con diferentes parámetros.”

## Diapositiva 7. Base de datos y funcionamiento

**Tecnologías:** SQL Server y Entity Framework Core.

**Flujo de una operación:**

1. El usuario realiza una acción en React.
2. React envía una solicitud HTTP a la API.
3. El controlador recibe la solicitud y utiliza el servicio.
4. El servicio aplica las validaciones y llama al repositorio.
5. Infrastructure utiliza Entity Framework Core para consultar o guardar en SQL Server.
6. La API devuelve la respuesta al frontend.

**Qué explicar:**  
“Así se conectan las distintas partes del sistema. La información queda guardada en la base de datos y el usuario recibe el resultado en la interfaz.”

## Diapositiva 8. Demostración

Mostrar, cuando estén integradas y probadas, estas operaciones:

1. Crear un proveedor.
2. Registrar un producto asociado al proveedor.
3. Consultar la lista de productos.
4. Modificar la cantidad o el precio.
5. Eliminar un registro de prueba.
6. Mostrar la interfaz React consumiendo la API.

**Importante:** presentar únicamente las funciones que estén implementadas y probadas en la versión final.

## Diapositiva 9. Conclusión

“Con este proyecto aplico los conocimientos de programación orientada a objetos, conexión a bases de datos, separación de capas y arquitectura distribuida. Además, se busca resolver una necesidad real de un taller mecánico, facilitando el control de sus productos y proveedores.”

## Enlace al repositorio

https://github.com/mateo07-cyber/Sistema-Inventario-Taller-Mecanico/tree/feature/capa-servicio
