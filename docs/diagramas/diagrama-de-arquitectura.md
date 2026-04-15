## Diagrama de Arquitectura

```mermaid
graph LR

Usuario[Usuario] --> Frontend[Frontend ShopSmart]
Frontend --> Backend[Backend API]
Backend --> Database[(PostgreSQL)]
```
