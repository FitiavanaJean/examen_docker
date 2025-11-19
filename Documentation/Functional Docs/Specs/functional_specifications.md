# Spécifications Fonctionnelles - Application de Prédiction de Prix de Voitures

## 1. Vue d'ensemble du projet

### 1.1 Objectif
Développer une application web d'intelligence artificielle permettant de prédire le prix de voitures en fonction de différentes variables. L'application sera architecturée en microservices dockerisés.

### 1.2 Architecture générale
- **Frontend** : Interface utilisateur réactive (conteneur Docker)
- **Backend** : API de prédiction ML (conteneur Docker)
- **Composants indépendants** : Services séparés (base de données, modèle ML, etc.)

## 2. Fonctionnalités principales

### 2.1 Prédiction de prix en temps réel
- **Description** : L'utilisateur sélectionne/modifie les variables de la voiture
- **Comportement** : Le prix se met à jour automatiquement sur l'affichage
- **Interface** : Pas de bouton "Prédire" - mise à jour instantanée
- **Image** : Affichage statique de l'image de voiture

### 2.2 Variables dynamiques
Les variables suivantes seront configurables par l'utilisateur :
- **Marque** : Sélection dans une liste prédéfinie
- **Modèle** : Dépendant de la marque sélectionnée
- **Année** : Plage d'années (ex: 2010-2024)
- **Kilométrage** : Saisie numérique
- **Type de carburant** : Essence, Diesel, Électrique, Hybride
- **Type de transmission** : Manuelle, Automatique
- **Nombre de portes** : 2, 3, 4, 5
- **Couleur** : Sélection dans une palette
- **État** : Neuf, Très bon, Bon, Correct
- **Options** : Climatisation, GPS, Toit ouvrant, etc.

## 3. Interface utilisateur

### 3.1 Layout principal
```
┌─────────────────────────────────────────────────────────────────────────────────┐
│  ┌─────────┐ ┌─────────────────────────────────────────────────────────────────┐ │
│  │         │ │                            HEADER                               │ │
│  │         │ │  ┌─────────────────────────────────────────────────────────────┐ │
│  │         │ │  │ Good Morning, [Nom Utilisateur]    [🔍 Search here] [03]   │ │
│  │         │ │  └─────────────────────────────────────────────────────────────┘ │
│  │         │ │                                                                 │
│  │         │ │  ┌─────────────────────────────────────────────────────────────┐ │
│  │         │ │  │                    PRÉDICTION DE PRIX                       │ │
│  │         │ │  │                                                             │ │
│  │         │ │  │  ┌─────────────────┐  ┌─────────────────────────────────────┐ │
│  │         │ │  │  │                 │  │                                     │ │
│  │         │ │  │  │   IMAGE STATIQUE│  │        FORMULAIRE DYNAMIQUE          │ │
│  │         │ │  │  │   DE LA VOITURE │  │                                     │ │
│  │         │ │  │  │                 │  │  • Marque: [Dropdown]               │ │
│  │         │ │  │  │                 │  │  • Modèle: [Dropdown]               │ │
│  │         │ │  │  │                 │  │  • Année: [Slider/Input]            │ │
│  │         │ │  │  │                 │  │  • Kilométrage: [Input]             │ │
│  │         │ │  │  │                 │  │  • Carburant: [Radio]               │ │
│  │         │ │  │  │                 │  │  • Transmission: [Radio]            │ │
│  │         │ │  │  │                 │  │  • État: [Dropdown]                 │ │
│  │         │ │  │  │                 │  │  • Options: [Checkboxes]            │ │
│  │         │ │  │  │                 │  │                                     │ │
│  │         │ │  │  └─────────────────┘  └─────────────────────────────────────┘ │
│  │         │ │  │                                                             │ │
│  │         │ │  │  ┌─────────────────────────────────────────────────────────┐ │
│  │         │ │  │  │              AFFICHAGE DU PRIX PRÉDIT                  │ │
│  │         │ │  │  │                                                         │ │
│  │         │ │  │  │  ┌─────────────────────────────────────────────────────┐ │
│  │         │ │  │  │  │              [PRIX PRÉDIT] €                        │ │
│  │         │ │  │  │  │              [Niveau de confiance]                  │ │
│  │         │ │  │  │  └─────────────────────────────────────────────────────┘ │
│  │         │ │  │  └─────────────────────────────────────────────────────────┘ │
│  │         │ │  └─────────────────────────────────────────────────────────────┘ │
│  │         │ │                                                                 │
│  │         │ │  ┌─────────────────────────────────────────────────────────────┐ │
│  │         │ │  │                    HISTORIQUE DES PRÉDICTIONS              │ │
│  │         │ │  │                                                             │ │
│  │         │ │  │  ┌─────────────────────────────────────────────────────────┐ │
│  │         │ │  │  │ [Voiture] [Caractéristiques] [Prix Prédit] [Date]      │ │
│  │         │ │  │  │ [Voiture] [Caractéristiques] [Prix Prédit] [Date]      │ │
│  │         │ │  │  │ [Voiture] [Caractéristiques] [Prix Prédit] [Date]      │ │
│  │         │ │  │  └─────────────────────────────────────────────────────────┘ │
│  │         │ │  └─────────────────────────────────────────────────────────────┘ │
│  │         │ │                                                                 │
│  │         │ └─────────────────────────────────────────────────────────────────┘ │
│  │         │                                                                   │
│  │ SIDEBAR │                                                                   │
│  │         │                                                                   │
│  │ [LOGO]  │                                                                   │
│  │         │                                                                   │
│  │ [🏠]    │                                                                   │
│  │ [🚗]    │                                                                   │
│  │         │                                                                   │
│  │         │                                                                   │
│  │ [👤]    │                                                                   │
│  └─────────┘                                                                   │
└─────────────────────────────────────────────────────────────────────────────────┘
```

### 3.2 Comportements interactifs
- **Mise à jour en temps réel** : Chaque modification de variable déclenche une nouvelle prédiction
- **Validation** : Vérification des valeurs saisies (plages acceptables)
- **Feedback visuel** : Indicateurs de chargement pendant la prédiction
- **Responsive** : Adaptation mobile/desktop

## 4. Architecture technique

### 4.1 Frontend (Conteneur Docker)
- **Framework** : React/Vue.js/Angular
- **Fonctions** :
  - Interface utilisateur réactive
  - Gestion des formulaires
  - Appels API vers le backend
  - Affichage des résultats

### 4.2 Backend (Conteneur Docker)
- **Framework** : FastAPI/Flask/Django
- **Fonctions** :
  - API REST pour la prédiction
  - Intégration du modèle ML
  - Validation des données
  - Gestion des erreurs

### 4.3 Modèle ML (Composant indépendant)
- **Type** : Régression (Random Forest, XGBoost, etc.)
- **Entraînement** : Sur dataset de voitures
- **Variables d'entrée** : Toutes les caractéristiques configurables
- **Sortie** : Prix prédit en euros

### 4.4 Base de données (Composant indépendant)
- **Type** : PostgreSQL/MongoDB
- **Contenu** :
  - Données d'entraînement
  - Historique des prédictions
  - Métadonnées (marques, modèles, etc.)

## 5. API Backend

### 5.1 Endpoint principal
```
POST /api/predict
Content-Type: application/json

{
  "marque": "Renault",
  "modele": "Clio",
  "annee": 2020,
  "kilometrage": 50000,
  "carburant": "Essence",
  "transmission": "Manuelle",
  "portes": 5,
  "couleur": "Blanc",
  "etat": "Bon",
  "options": ["climatisation", "gps"]
}

Response:
{
  "prix_predit": 12500,
  "confiance": 0.85,
  "timestamp": "2024-01-15T10:30:00Z"
}
```

### 5.2 Endpoints secondaires
- `GET /api/marques` : Liste des marques disponibles
- `GET /api/modeles/{marque}` : Modèles pour une marque
- `GET /api/options` : Options disponibles

## 6. Docker Compose

### 6.1 Services
```yaml
services:
  frontend:
    build: ./frontend
    ports:
      - "3000:3000"
    depends_on:
      - backend

  backend:
    build: ./backend
    ports:
      - "8000:8000"
    depends_on:
      - ml-service
      - database

  ml-service:
    build: ./ml-service
    ports:
      - "5000:5000"

  database:
    image: postgres:latest
    environment:
      POSTGRES_DB: car_prices
      POSTGRES_USER: user
      POSTGRES_PASSWORD: password
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  postgres_data:
```

## 7. Tests et validation

### 7.1 Tests fonctionnels
- Validation des formulaires
- Précision des prédictions
- Performance des appels API
- Interface responsive

### 7.2 Métriques de qualité
- Précision du modèle ML (R², MAE)
- Temps de réponse API (< 500ms)
- Disponibilité (> 99.9%)

## 8. Déploiement

### 8.1 Environnements
- **Développement** : Docker Compose local
- **Staging** : Serveur de test
- **Production** : Cloud (AWS/GCP/Azure)

### 8.2 Monitoring
- Logs des prédictions
- Métriques de performance
- Alertes en cas d'erreur

## 9. Évolutions futures

### 9.1 Fonctionnalités additionnelles
- Historique des prédictions
- Comparaison de prix
- Graphiques d'évolution
- Export des résultats

### 9.2 Améliorations techniques
- Cache Redis pour les prédictions
- Load balancing
- Auto-scaling
- A/B testing des modèles 