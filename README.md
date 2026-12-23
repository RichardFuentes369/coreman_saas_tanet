# Boilerplate Angular + NestJS multi-cliente

Angular + NestJS + TypeScript + MySQL. El código compartido vive en
`nest/src/core` y `angular/src/app/mods`. Cada cliente hereda del core y añade
solo lo suyo en `clients/<nombre>/{backend,frontend}`.

## Crear un cliente

```bash
cd nest
npm run client:new 
# ¿Qué nuevo cliente quieres crear? ppp
```

El script crea la carpeta del cliente, su `.env`, su base de datos y la
configuración. Ver [clients/README.md](clients/README.md).

## Crear solo una base de datos

```bash
cd nest
npm run db:create
# ¿Qué base de datos quieres crear? core_ppp
```

## Arrancar

```bash
# Solo core
cd nest && npm run build && npm run start:prod

# Un cliente
cd nest && npm run build && ENV_FILE=.env.ppp npm run start:prod
```

Más detalles en `clients/README.md`.


## Documentación real


> nest
	npm run client:new -- prueba 
	ENV_FILE=.env.prueba npm run start:dev
	
	ENV_FILE=.env.prueba2 PORT=3001 npm run start:dev

> angular
	npm run start