# 📘 Historias de Usuario – ShopSmart MVP

## Índice

- Introducción
- Alcance funcional
- Historias de usuario
- Priorización
- Trazabilidad

---

## Introducción

Este documento reúne las historias de usuario del proyecto **ShopSmart MVP**. Su propósito es definir las capacidades funcionales mínimas del sistema y servir de base para la implementación del MVP.

---

## Alcance funcional

El proyecto contempla las siguientes capacidades:

- consulta de productos
- gestión de carrito de compras
- registro de clientes
- creación de pedidos
- consulta de pedidos realizados

---

## Historias de usuario

### HU-01 — Consultar catálogo

**Como** usuario de la tienda  
**Quiero** visualizar los productos disponibles  
**Para** elegir los artículos que deseo comprar.

#### Criterios de aceptación
- El sistema debe mostrar una lista de productos.
- Cada producto debe incluir nombre, descripción, precio y stock.
- La información debe provenir de la base de datos.

---

### HU-02 — Agregar productos al carrito

**Como** usuario de la tienda  
**Quiero** agregar productos al carrito  
**Para** preparar mi compra antes de confirmarla.

#### Criterios de aceptación
- El usuario debe poder agregar un producto al carrito.
- El carrito debe mostrar cantidad y subtotal.
- El sistema debe permitir quitar productos del carrito.

---

### HU-03 — Generar pedido

**Como** usuario de la tienda  
**Quiero** confirmar mi compra  
**Para** registrar un pedido en el sistema.

#### Criterios de aceptación
- El sistema debe solicitar nombre y correo del cliente.
- El sistema debe registrar el pedido en base de datos.
- El sistema debe descontar stock de los productos comprados.
- El sistema debe responder con un mensaje de confirmación.

---

### HU-04 — Consultar pedidos recientes

**Como** usuario de la tienda  
**Quiero** ver los pedidos generados  
**Para** comprobar que la compra fue registrada correctamente.

#### Criterios de aceptación
- El sistema debe mostrar la lista de pedidos.
- Debe incluir cliente, correo, total y fecha de creación.

---

## Priorización

1. HU-01 — Consultar catálogo
2. HU-02 — Agregar productos al carrito
3. HU-03 — Generar pedido
4. HU-04 — Consultar pedidos recientes

---

## Trazabilidad

| Código | Historia de Usuario | Estado |
|--------|----------------------|--------|
| HU-01 | Consultar catálogo | Implementada |
| HU-02 | Agregar productos al carrito | Implementada |
| HU-03 | Generar pedido | Implementada |
| HU-04 | Consultar pedidos recientes | Implementada |
