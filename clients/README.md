# Clientes

Cada cliente hereda del core y añade solo lo suyo. Tiene **backend y frontend**
propios dentro de su carpeta.

```
clients/<nombre>/
├── backend/
│   └── <nombre>.module.ts   # módulo Nest del cliente
├── frontend/
│   └── index.ts             # rutas y menú que aporta el cliente
├── <nombre>.env             # (en nest/) BD y secretos, ignorado por git
├── client.json
└── README.md
```

El core está en `nest/src/core` y `angular/src/app/mods`. El cliente **importa**
del core; el core **nunca** importa del cliente.

## Crear un cliente

```bash
cd nest
npm run client:new
# ¿Qué nuevo cliente quieres crear? ppp
```

El script crea:

1. `clients/ppp/backend/ppp.module.ts`
2. `clients/ppp/frontend/index.ts`
3. `nest/.env.ppp` (BD `core_ppp`, secretos JWT propios)
4. `clients/ppp/client.json` y `README.md`
5. la BD `core_ppp` con esqueleto, datos base y migraciones

Opciones: `npm run client:new -- ppp --no-db` (solo archivos), `--force` (reemplazar BD con datos).

## Crear solo una base de datos

```bash
cd nest
npm run db:create
# ¿Qué base de datos quieres crear? core_ppp
```

O `npm run db:create -- core_ppp`. Opciones: `--no-seed`, `--force`.

## Arrancar un cliente

```bash
cd nest
npm run build
ENV_FILE=.env.ppp npm run start:prod
```

Sin `CLIENT_NAME` / `ENV_FILE`, la app arranca solo con el core.

## Regla de herencia

| Caso | Dónde |
| --- | --- |
| Lo usan todos | `nest/src/core` o `angular/src/app/mods` |
| Lo usa solo un cliente | `clients/<nombre>/backend` o `/frontend` |
| Lo usan 2 o más | evaluar subirlo al core con flag |

Si aparece un `if (cliente === 'x')` dentro del core, falta un punto de extensión.
