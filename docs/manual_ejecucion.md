# ▶️ Manual de Ejecución – ShopSmart MVP

## Requisitos previos

- Docker Desktop instalado y abierto.
- Visual Studio Code o cualquier editor para abrir el proyecto.

---

## Pasos para ejecutar el sistema

### 1. Descomprimir el proyecto
Ubicar la carpeta `shopsmart-mvp` en el equipo.

### 2. Abrir terminal en la raíz del proyecto
Verificar que allí se encuentre el archivo `docker-compose.yml`.

### 3. Ejecutar el sistema

```bash
docker compose up --build
```

### 4. Acceder a las URLs

- Frontend: `http://localhost:5175`
- Backend: `http://localhost:8084`
- Productos: `http://localhost:8084/api/products`
- Pedidos: `http://localhost:8084/api/orders`

---

## Detener el sistema

```bash
docker compose down
```

---

## Reinicio limpio

```bash
docker compose down -v
docker compose up --build
```
