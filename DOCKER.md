# Docker Setup

## Requisitos
- Docker instalado
- Docker Compose instalado (opcional)

## Construir y ejecutar

### Opción 1: Usando Docker Compose (recomendado)

```bash
# Construir y ejecutar en segundo plano
docker-compose up -d

# Ver logs
docker-compose logs -f

# Detener
docker-compose down
```

### Opción 2: Usando Docker directamente

```bash
# Construir la imagen
docker build -t portfolio-app .

# Ejecutar el contenedor
docker run -p 3000:3000 portfolio-app
```

## Acceder a la aplicación

Una vez ejecutado, la aplicación estará disponible en:
- http://localhost:3000

## Variables de entorno

Si necesitas variables de entorno, crea un archivo `.env.local` y descomenta la sección `env_file` en el `docker-compose.yml`.

## Comandos útiles

```bash
# Reconstruir si hay cambios
docker-compose up -d --build

# Ver contenedores activos
docker ps

# Detener y eliminar contenedores
docker-compose down

# Ver logs en tiempo real
docker-compose logs -f portfolio
```
