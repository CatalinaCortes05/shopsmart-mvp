# 🔌 API Endpoints – ShopSmart MVP

## GET /

Retorna un mensaje general indicando que la API está funcionando.

---

## GET /api/health

Verifica la salud del servicio y la conexión a la base de datos.

---

## GET /api/products

Devuelve la lista de productos disponibles.

---

## GET /api/customers

Devuelve la lista de clientes registrados.

---

## POST /api/customers

Permite registrar un cliente manualmente.

### Body sugerido

```json
{
  "fullName": "Catalina Rojas",
  "email": "catalina@example.com"
}
```

---

## GET /api/orders

Devuelve la lista de pedidos recientes.

---

## POST /api/orders

Genera un nuevo pedido y registra automáticamente al cliente si no existe.

### Body sugerido

```json
{
  "customerName": "Catalina Rojas",
  "customerEmail": "catalina@example.com",
  "items": [
    { "productId": 1, "quantity": 1 },
    { "productId": 2, "quantity": 2 }
  ]
}
```
