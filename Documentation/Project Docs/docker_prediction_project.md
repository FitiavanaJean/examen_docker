# Projet Docker - Application de Prédiction

**Date :** 05/07/2025  
**Matière :** Docker  
**Sujet :** Application de Prédiction (Automobile ou Smartphone)

## Description du Projet

L'objectif est de créer une application de prédiction utilisant Docker pour la containerisation. Vous devez choisir entre deux sujets :
1. **Prédiction de prix d'automobiles**
2. **Prédiction de prix de smartphones**

## Spécifications Techniques

### Durée
- **3 semaines** (25 juillet)

### Outils et Technologies
- **GitHub** pour le versioning
- **Docker** pour la containerisation
  - **2 paramètres :**
    - Irlande (I-24?)
    - Paisalia (08?)

### Sujet au Choix

#### Option 1 : Prédiction de Prix d'Automobiles
- Prédiction des prix de voitures selon différents critères
- Graphiques de prédiction des prix par région
- Analyse comparative des modèles

#### Option 2 : Prédiction de Prix de Smartphones  
- Prédiction des prix de smartphones selon les spécifications
- Analyse des tendances du marché
- Comparaison par marques et modèles

## Prérequis et Données

### Pour la Prédiction d'Automobiles

#### Prérequis Techniques
- Python 3.8+
- Pandas, NumPy, Scikit-learn
- Matplotlib, Seaborn pour visualisation
- Flask/FastAPI pour l'API web
- Docker et Docker Compose

#### Données Nécessaires
- **Caractéristiques techniques :**
  - Marque, modèle, année
  - Kilométrage
  - Type de carburant (essence, diesel, électrique)
  - Puissance (chevaux)
  - Transmission (manuelle/automatique)
  - Nombre de portes
  - Taille du moteur

- **Informations contextuelles :**
  - Région/pays de vente
  - État du véhicule (neuf, occasion)
  - Historique d'accidents
  - Nombre de propriétaires précédents

- **Sources de données suggérées :**
  - Kaggle Car Price Dataset
  - Données de sites d'annonces automobiles
  - APIs publiques de constructeurs

### Pour la Prédiction de Smartphones

#### Prérequis Techniques
- Python 3.8+
- Pandas, NumPy, Scikit-learn
- Matplotlib, Seaborn pour visualisation  
- Flask/FastAPI pour l'API web
- Docker et Docker Compose

#### Données Nécessaires
- **Spécifications techniques :**
  - Marque, modèle
  - Système d'exploitation (Android, iOS)
  - Taille de l'écran
  - Résolution d'écran
  - Processeur (type, fréquence)
  - RAM (Go)
  - Stockage interne (Go)
  - Capacité batterie (mAh)
  - Appareil photo (mégapixels)
  - Connectivité (4G, 5G, WiFi, Bluetooth)

- **Informations marché :**
  - Date de sortie
  - Prix de lancement
  - Région de commercialisation
  - Disponibilité
  - Note des utilisateurs

- **Sources de données suggérées :**
  - Kaggle Mobile Price Dataset
  - APIs de sites de comparaison tech
  - Données de fabricants
  - Sites de review technologique

## Étapes de Mise en Place

### 1. Préparation de l'Environnement

#### 1.1 Configuration du Dépôt Git
```bash
# Créer un nouveau dépôt GitHub
git init
git remote add origin <votre-repo-github>

# Structure du projet
mkdir prediction-app
cd prediction-app
mkdir src data models docker-compose
```

#### 1.2 Structure des Fichiers
```
prediction-app/
├── src/
│   ├── app.py
│   ├── models/
│   └── utils/
├── data/
│   └── datasets/
├── docker/
│   ├── Dockerfile
│   └── requirements.txt
├── docker-compose.yml
└── README.md
```

### 2. Développement de l'Application

#### 2.1 Application de Prédiction
- Développer le modèle de prédiction pour les prêts automobiles
- Intégrer les paramètres régionaux (Irlande, Paisalia)
- Créer les graphiques de visualisation des taux par région

#### 2.2 Interface Utilisateur
- Interface web pour saisir les données
- Affichage des résultats de prédiction
- Graphiques interactifs

### 3. Containerisation avec Docker

#### 3.1 Exemple de Structure Docker
```dockerfile
FROM python:3.9-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install -r requirements.txt

COPY src/ .

EXPOSE 5000

CMD ["python", "app.py"]
```

#### 3.2 Exemple Docker Compose
```yaml
version: '3.8'
services:
  prediction-app:
    build: .
    ports:
      - "5000:5000"
    volumes:
      - ./data:/app/data
    environment:
      - FLASK_ENV=production
```

### 4. Fonctionnalités à Implémenter

#### 4.1 Prédiction (selon votre choix)
- **Pour automobiles :** Modèle de machine learning pour prédire les prix de voitures
- **Pour smartphones :** Modèle de machine learning pour prédire les prix de smartphones
- Analyse des données par région (Irlande, Paisalia)
- Calcul des prédictions avec métriques de performance

#### 4.2 Visualisation
- Graphiques des prix par région/marque
- Tableaux de bord interactifs
- Métriques de performance du modèle
- Comparaisons et tendances

#### 4.3 Paramètres Régionaux
- Configuration spécifique pour l'Irlande
- Configuration spécifique pour Paisalia
- Adaptation des modèles selon les régions

### 5. Déploiement

#### 5.1 Construction de l'Image
```bash
# Construire l'image Docker
docker build -t prediction-app .

# Lancer avec Docker Compose
docker-compose up -d
```

#### 5.2 Tests et Validation
- Tests unitaires de l'application
- Validation des prédictions
- Tests d'intégration avec Docker

### 6. Livrables

#### 6.1 Code Source
- Application Python complète
- Modèles de prédiction
- Interface utilisateur

#### 6.2 Documentation
- README détaillé
- Documentation technique
- Guide d'utilisation

#### 6.3 Containerisation
- Dockerfile optimisé
- Docker Compose configuré
- Scripts de déploiement

## Planning

| Semaine | Tâches |
|---------|--------|
| **Semaine 1** | Setup projet, développement modèle de base |
| **Semaine 2** | Interface utilisateur, intégration Docker |
| **Semaine 3** | Tests, optimisation, documentation |

## Critères d'Évaluation

- Fonctionnalité de l'application de prédiction
- Qualité de la containerisation Docker
- Documentation et présentation
- Respect des délais (25 juillet)

## Critères de Choix du Sujet

### Choisir Automobiles si :
- Vous avez un intérêt pour le secteur automobile
- Vous souhaitez travailler avec des données variées (technique + marché)
- Vous voulez analyser l'impact géographique sur les prix
- Vous avez accès à des données d'annonces automobiles

### Choisir Smartphones si :
- Vous êtes passionné par la technologie mobile
- Vous voulez analyser l'évolution rapide du marché tech
- Vous préférez des données plus techniques et spécifiques
- Vous avez accès à des APIs de comparaison technologique

## Ressources Nécessaires

- Données selon votre choix (automobiles ou smartphones)
- Environnement de développement Python
- Docker et Docker Compose
- Accès à GitHub pour le versioning

## Notes Importantes

- Bien documenter le processus de prédiction
- Optimiser les performances dans les conteneurs
- Prévoir la scalabilité de l'application
- Respecter les bonnes pratiques Docker