# =====================================================================
# Jago Grahak - single-container build (React UI + Spring Boot API/JAR)
#
# The frontend is compiled first, then bundled into the backend JAR as
# static resources (see backend/pom.xml -> maven-resources-plugin).
# =====================================================================

# ---------- Stage 1: build the React frontend ----------
FROM node:22-alpine AS frontend-build
WORKDIR /build/frontend
COPY frontend/package*.json ./
RUN npm ci
COPY frontend/ ./
# The UI is served by the backend, so the API is same-origin.
ENV VITE_API_BASE_URL=/api
RUN npm run build

# ---------- Stage 2: build the Spring Boot backend ----------
FROM maven:3.9.9-eclipse-temurin-21 AS backend-build
WORKDIR /build
COPY backend/ backend/
# pom bundles ../frontend/dist into the JAR -> place the built UI there.
COPY --from=frontend-build /build/frontend/dist frontend/dist
RUN mvn -f backend/pom.xml -B clean package -DskipTests

# ---------- Stage 3: runtime ----------
FROM eclipse-temurin:21-jre
WORKDIR /app
COPY --from=backend-build /build/backend/target/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "/app/app.jar"]
