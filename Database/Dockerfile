FROM postgres:15

# Variables d'environnement pour la base de données
ENV POSTGRES_DB=car_prediction
ENV POSTGRES_USER=postgres
ENV POSTGRES_PASSWORD=postgres

# Créer un script d'initialisation pour créer la base de données
RUN echo "CREATE DATABASE car_prediction;" > /docker-entrypoint-initdb.d/01_create_db.sql

# Exposer le port PostgreSQL
EXPOSE 5432
