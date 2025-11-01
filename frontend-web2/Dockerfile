# --- Build Stage ---
FROM node:20-alpine AS build

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build


# --- Nginx Stage ---
FROM nginx:alpine

# Xóa default html của nginx
RUN rm -rf /usr/share/nginx/html/*

# Copy build từ stage trước
COPY --from=build /app/dist /usr/share/nginx/html

# Copy file cấu hình nginx tùy chỉnh
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose port 80
EXPOSE 80

# Chạy nginx
CMD ["nginx", "-g", "daemon off;"]
