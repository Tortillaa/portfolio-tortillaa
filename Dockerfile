# syntax=docker/dockerfile:1
# Vista previa local de la web tal y como quedará publicada:
#   docker compose up --build   →   http://localhost:8080/portfolio-tortillaa/

# 1 · Build de Astro
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
# Opcional: con GITHUB_TOKEN en el entorno, el build lee los repos sin chocar con el límite
# de la API. Va como secreto: no queda guardado en la imagen.
RUN --mount=type=secret,id=github_token,env=GITHUB_TOKEN npm run build

# 2 · Servidor estático
FROM nginx:1.27-alpine
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html/portfolio-tortillaa
EXPOSE 80
