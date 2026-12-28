># 1) Boilerplate Angular + NestJS multi-cliente

## a. Instalar paquetes en proyecto Angular
 * npm i --legacy-peer-deps
 * ng serve

## b. Instalar paquetes en proyecto Nest 
 * npm i
 * nest start --watch


># 2) Ejecutar proyecto

 ```
 * NOTA: El arreglo "registry" alojado en el archivo "angular>src>app>clients>registry.ts" debe estar vacio si no existen clientes en la carpeta ./clients]
  
 ```
## a. Nest
 * ENV_FILE=.env npm run start:prod [Si solo correra el core]
 * ENV_FILE=.env.prueba npm run start:prod [Si correra un cliente especifico, en este caso "prueba"]

## b. angular 
 * cd angular
 * ng serve

---

># 3) Creación de clientes

## a. nest
 *	npm run client:new -- default 
 *  ENV_FILE=.env.default \
    ADMIN_EMAIL=admin@correo.com \
    ADMIN_PASSWORD='Qwerty000001' \
    ADMIN_FIRST_NAME='Admin' \
    ADMIN_LAST_NAME='Admin' \
    npm run admin:create
 *	ENV_FILE=.env.default PORT=3000 npm run start:dev
 * ENV_FILE=.env.default npm run db:migrate

## b. angular
 *  npm run start