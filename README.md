# 🛍️ ShopSmart MVP

## Descripción general

**ShopSmart MVP** es una aplicación web académica que simula el flujo principal de una tienda virtual. El sistema permite visualizar productos, agregarlos a un carrito de compras y generar pedidos, integrando un frontend, un backend, una base de datos PostgreSQL y contenedores Docker.

A diferencia de una solución mínima o solo backend, este proyecto incluye una interfaz visual funcional, una API REST, persistencia de datos y documentación técnica completa.

---

## Tecnologías utilizadas

### Backend
- Node.js
- Express
- PostgreSQL

### Frontend
- HTML
- CSS
- JavaScript
- Nginx

### Infraestructura
- Docker
- Docker Compose
- Git y GitHub

---

## Estructura del proyecto

```text
shopsmart-mvp
│
├── backend
├── frontend
├── database
├── docs
├── docker-compose.yml
└── README.md
```

---

## Funcionalidades principales

- Consulta de productos
- Agregar productos al carrito
- Confirmar compras
- Registro automático de clientes
- Consulta de pedidos recientes
- Persistencia en PostgreSQL

---

## Ejecución del proyecto

### 1. Abrir Docker Desktop

### 2. Ubicarse en la raíz del proyecto

```bash
docker compose up --build
```

### 3. Acceder al sistema

- Frontend: `http://localhost:5175`
- Backend: `http://localhost:8084`
- Endpoint productos: `http://localhost:8084/api/products`

---

## Autoría

Proyecto preparado para **Catalina**, con estructura académica, documentación y despliegue local mediante Docker.
