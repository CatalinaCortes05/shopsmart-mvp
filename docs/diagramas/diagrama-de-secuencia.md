## Diagrama de Secuencia – Generación de Pedido

```mermaid
sequenceDiagram

participant U as Usuario
participant F as Frontend
participant B as Backend
participant D as Base de Datos

U->>F: Selecciona productos
F->>B: Envía pedido
B->>D: Registra cliente y pedido
D-->>B: Confirmación
B-->>F: Respuesta exitosa
F-->>U: Muestra mensaje de confirmación
```
