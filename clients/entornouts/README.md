# Cliente entornouts

Este cliente hereda del core. Tiene backend y frontend propios, sin copiar código compartido.

## Estructura

| Ruta | Contenido |
| --- | --- |
| `backend/entornouts.module.ts` | Módulo Nest del cliente. |
| `frontend/index.ts` | Rutas y menú que aporta el cliente. |
| `../../nest/.env.entornouts` | Variables, BD y secretos. |
| `client.json` | Metadatos del cliente. |

## Base de datos

`core_entornouts`

## Arrancar

```bash
cd nest
ENV_FILE=.env.entornouts npm run start:dev
```

## Crear el administrador inicial

No hay credenciales por defecto:

```bash
cd nest
ENV_FILE=.env.entornouts ADMIN_EMAIL=admin@example.com ADMIN_PASSWORD='clave-larga-y-unica' npm run admin:create
```

## Reglas

1. El cliente importa del core; el core nunca importa del cliente.
2. Si una funcionalidad la piden 2 o más clientes, evalúa subirla al core con un flag.
3. Si es solo de entornouts, se queda en esta carpeta.
