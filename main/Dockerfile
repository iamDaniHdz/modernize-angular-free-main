# ---------- Base: dependencias ----------
FROM node:22-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --legacy-peer-deps

# ---------- Desarrollo: ng serve con hot reload ----------
FROM deps AS dev
COPY . .
EXPOSE 4200
CMD ["npx", "ng", "serve", "--host", "0.0.0.0", "--port", "4200", "--poll", "1000"]

# ---------- Build de producción ----------
FROM deps AS build
COPY . .
RUN npx ng build --configuration production

# ---------- Producción: servido con nginx ----------
FROM nginx:alpine AS prod
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist/Modernize/browser /usr/share/nginx/html
EXPOSE 80
