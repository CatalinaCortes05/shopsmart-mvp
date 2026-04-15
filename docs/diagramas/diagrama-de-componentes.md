## Diagrama de Componentes

```mermaid
graph TB

UI[Interfaz Web]
API[API REST]
DB[(Base de Datos)]
Docker[Docker Compose]
Docs[Documentación]

UI --> API
API --> DB
Docker --> UI
Docker --> API
Docker --> DB
Docs --> UI
Docs --> API
Docs --> DB
```
