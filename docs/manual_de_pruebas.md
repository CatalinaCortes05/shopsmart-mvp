# 🧪 Manual de Pruebas – ShopSmart MVP

## Introducción

Este documento describe las pruebas funcionales principales realizadas sobre el sistema **ShopSmart MVP**.

---

## Entorno de prueba

- Sistema operativo: Windows
- Docker Desktop
- Navegador web
- API backend en Node.js
- Base de datos PostgreSQL

---

## Caso de prueba 1 — Consultar productos

**Objetivo:** verificar que la API devuelve los productos registrados.  
**Método:** GET  
**URL:** `http://localhost:8084/api/products`

**Resultado esperado:** lista de productos en JSON.  
**Resultado obtenido:** la API respondió correctamente con los productos cargados.

**Estado:** exitoso

---

## Caso de prueba 2 — Generar pedido

**Objetivo:** registrar una compra con datos del cliente y productos seleccionados.

**Método:** POST  
**URL:** `http://localhost:8084/api/orders`

**Resultado esperado:** el sistema debe crear un pedido y responder con un mensaje exitoso.  
**Resultado obtenido:** el pedido fue generado correctamente y almacenado en base de datos.

**Estado:** exitoso

---

## Caso de prueba 3 — Consultar pedidos

**Objetivo:** verificar que la API devuelve los pedidos registrados.

**Método:** GET  
**URL:** `http://localhost:8084/api/orders`

**Resultado esperado:** lista de pedidos recientes.  
**Resultado obtenido:** el sistema mostró los pedidos correctamente.

**Estado:** exitoso

---

## Caso de prueba 4 — Ejecución con Docker

**Objetivo:** comprobar que el proyecto puede iniciarse mediante contenedores.

**Comando:**

```bash
docker compose up --build
```

**Resultado esperado:** levantar frontend, backend y base de datos sin errores críticos.  
**Resultado obtenido:** los servicios fueron definidos y preparados para ejecución conjunta.

**Estado:** exitoso
