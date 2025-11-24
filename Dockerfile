# Stage 1 — Build Angular app
FROM node:20 AS build
WORKDIR /app
COPY . .
RUN npm install && npm run build -- --configuration production

# Stage 2 — Serve with NGINX and backend proxy
FROM nginx:alpine

# Remove default NGINX page
RUN rm -rf /usr/share/nginx/html/*

# Copy built Angular app
COPY --from=build /app/dist/carconnect-ui/browser /usr/share/nginx/html

# Copy custom NGINX config (contains reverse proxy rules)
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
