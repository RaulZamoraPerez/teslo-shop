

# Descripcion 


## Correr en dev

1. clonar el repositorio
2. crear una copia del archivo ```.env.template``` a ```.env``` y cambiar las variables de entorno
3. instalar dependencias ``` npm i ```
4. levantar la bd ``` docker compose up -d```
5. correr las migraciones de Prisma ```npx prisma migrate dev  ```
6. ejecutar seed ``` npm run seed ```
7. correr el proyecto ``` npm run dev ```


## Correr en prod
