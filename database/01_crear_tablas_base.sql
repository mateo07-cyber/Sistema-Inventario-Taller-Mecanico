/*
  TallerPro - tablas base para una instalación nueva.
  Ejecutar dentro de SistemaInventarioTallerMecanicoDB.
  MovimientosInventario se crea mediante la migración CrearTablaMovimientos.
*/
IF OBJECT_ID(N'dbo.Proveedores', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.Proveedores
    (
        Id INT IDENTITY(1,1) NOT NULL CONSTRAINT PK_Proveedores PRIMARY KEY,
        Nombre NVARCHAR(MAX) NOT NULL,
        Telefono NVARCHAR(MAX) NOT NULL,
        Correo NVARCHAR(MAX) NOT NULL
    );
END;
GO

IF OBJECT_ID(N'dbo.Productos', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.Productos
    (
        Id INT IDENTITY(1,1) NOT NULL CONSTRAINT PK_Productos PRIMARY KEY,
        Nombre NVARCHAR(MAX) NOT NULL,
        Precio DECIMAL(18,2) NOT NULL,
        Cantidad INT NOT NULL,
        ProveedorId INT NOT NULL,
        CONSTRAINT FK_Productos_Proveedores_ProveedorId
            FOREIGN KEY (ProveedorId) REFERENCES dbo.Proveedores(Id)
    );

    CREATE INDEX IX_Productos_ProveedorId ON dbo.Productos(ProveedorId);
END;
GO
