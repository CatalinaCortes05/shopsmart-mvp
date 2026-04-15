# 🖥️ Ambiente del Proyecto – ShopSmart MVP

## Introducción

El presente documento describe el ambiente técnico utilizado para el desarrollo y ejecución del proyecto **ShopSmart MVP**.

---

## Arquitectura general

El sistema está compuesto por:

- Frontend
- Backend
- Base de datos PostgreSQL
- Contenedores Docker

---

## Tecnologías utilizadas

### Backend
- Node.js
- Express
- pg

### Frontend
- HTML
- CSS
- JavaScript
- Nginx

### Base de datos
- PostgreSQL 15

### Infraestructura
- Docker
- Docker Compose
- GitHub

---

## Puertos utilizados

- Frontend: 5175
- Backend: 8084
- Base de datos: 5434

---

## Contenedores configurados

- shopsmart-postgres
- shopsmart-backend
- shopsmart-frontend

---

## Variables principales

- POSTGRES_DB=shopsmart_db
- POSTGRES_USER=postgres
- POSTGRES_PASSWORD=postgres123
- DB_HOST=postgres
- DB_PORT=5432

---

## Ejecución del sistema

```bash
docker compose up --build
```

---

## URL de acceso

- Frontend: http://localhost:5175
- Backend: http://localhost:8084
- Productos: http://localhost:8084/api/products
