FROM maven:3.9.6-eclipse-temurin-17 AS build
WORKDIR /app
# Copier le POM d'abord pour mettre en cache les dépendances Maven
COPY pom.xml .
RUN mvn dependency:go-offline

# Copier le code source
COPY src ./src
# Compiler l'application
RUN mvn clean package -DskipTests

# Etape finale : execution
FROM eclipse-temurin:17-jre-jammy
WORKDIR /app
COPY --from=build /app/target/homologation-api-0.0.1-SNAPSHOT.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
