
FROM maven:3.9.6-eclipse-temurin-17 AS build

WORKDIR /app

# Copy pom.xml trước để tận dụng cache Maven
COPY pom.xml .

# Copy toàn bộ source code
COPY src ./src

# Build Maven, tự retry 3 lần nếu download dependency thất bại
RUN mvn clean install -DskipTests

FROM eclipse-temurin:17-jdk-alpine

WORKDIR /app

# Copy jar từ stage build
COPY --from=build /app/target/*.jar app.jar

# Tạo thư mục data
RUN mkdir -p /app/data

# Expose port backend
EXPOSE 8080

# Chạy backend
ENTRYPOINT ["java", "-jar", "app.jar"]
