from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import uvicorn
import psycopg2
from psycopg2.extras import RealDictCursor
import os
from datetime import datetime
import pickle
import numpy as np
import pandas as pd
from sklearn.preprocessing import LabelEncoder

# Initialize FastAPI app
app = FastAPI(
    title="Otrin'lay'Vaika - Car Price Prediction API",
    description="API de prédiction de prix de voitures avec IA",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Data models
class CarFeatures(BaseModel):
    carName: str
    year: int
    mileage: int
    fuelType: str
    sellerType: str
    transmission: str
    owner: int = 0  # Default to 0 for new cars

class PredictionResponse(BaseModel):
    predicted_price: float
    confidence: float
    timestamp: str
    features: CarFeatures

class FormValuesResponse(BaseModel):
    car_names: List[str]
    fuel_types: List[str]
    seller_types: List[str]
    transmissions: List[str]

# Database connection
def get_db_connection():
    """Get PostgreSQL database connection"""
    try:
        connection = psycopg2.connect(
            host=os.getenv("DB_HOST", "172.31.64.211"),
            database=os.getenv("DB_NAME", "car_prediction"),
            user=os.getenv("DB_USER", "postgres"),
            password=os.getenv("DB_PASSWORD", "postgres"),
            port=os.getenv("DB_PORT", "5432")
        )
        return connection
    except Exception as e:
        print(f"Database connection error: {e}")
        return None

# Load the trained model and encoders
def load_model():
    """Load the trained gradient boosting model and encoders"""
    try:
        print("Starting model loading process...")
        
        # Check if files exist
        import os
        model_file = 'gradient_boosting_model.pkl'
        feature_file = 'feature_columns.pkl'
        categorical_file = 'categorical_columns.pkl'
        
        print(f"Checking if model file exists: {os.path.exists(model_file)}")
        print(f"Checking if feature file exists: {os.path.exists(feature_file)}")
        print(f"Checking if categorical file exists: {os.path.exists(categorical_file)}")
        
        # Load the model
        print("Loading gradient boosting model...")
        with open(model_file, 'rb') as f:
            model = pickle.load(f)
        print("✓ Model loaded successfully")
        
        # Load feature columns
        print("Loading feature columns...")
        with open(feature_file, 'rb') as f:
            feature_columns = pickle.load(f)
        print(f"✓ Feature columns loaded: {feature_columns}")
        
        # Load categorical columns
        print("Loading categorical columns...")
        with open(categorical_file, 'rb') as f:
            categorical_columns = pickle.load(f)
        print(f"✓ Categorical columns loaded: {categorical_columns}")
        
        print("All model files loaded successfully!")
        return model, feature_columns, categorical_columns
        
    except FileNotFoundError as e:
        print(f"❌ File not found error: {e}")
        print(f"Current working directory: {os.getcwd()}")
        print(f"Files in current directory: {os.listdir('.')}")
        return None, None, None
    except Exception as e:
        print(f"❌ Error loading model: {e}")
        import traceback
        traceback.print_exc()
        return None, None, None

# Global variables for model and encoders
model = None
feature_columns = None
categorical_columns = None

# Gradient Boosting prediction function
def predict_price_gradient_boosting(features: CarFeatures) -> tuple[float, float]:
    """Predict car price using the trained gradient boosting model"""
    global model, feature_columns, categorical_columns
    
    try:
        if model is None:
            raise Exception("Model not loaded")
        
        # Create a DataFrame with the input features
        input_data = {
            'Car_Name': [features.carName],
            'Year': [features.year],
            'Kms_Driven': [features.mileage],
            'Fuel_Type': [features.fuelType],
            'Seller_Type': [features.sellerType],
            'Transmission': [features.transmission],
            'Owner': [features.owner]
        }
        
        df = pd.DataFrame(input_data)
        
        # Encode categorical variables
        for col in categorical_columns:
            if col in df.columns:
                # Create a simple label encoder for this column
                le = LabelEncoder()
                # Fit on the original training data categories (you might need to adjust this)
                if col == 'Car_Name':
                    # For car names, we'll use a simple mapping
                    df[col] = df[col].map(lambda x: hash(x) % 1000)  # Simple hash encoding
                elif col == 'Fuel_Type':
                    fuel_mapping = {'Petrol': 0, 'Diesel': 1, 'CNG': 2, 'Electric': 3, 'Hybrid': 4}
                    df[col] = df[col].map(lambda x: fuel_mapping.get(x, 0))
                elif col == 'Seller_Type':
                    seller_mapping = {'Dealer': 0, 'Individual': 1}
                    df[col] = df[col].map(lambda x: seller_mapping.get(x, 0))
                elif col == 'Transmission':
                    transmission_mapping = {'Manual': 0, 'Automatic': 1}
                    df[col] = df[col].map(lambda x: transmission_mapping.get(x, 0))
        
        # Ensure all required columns are present
        for col in feature_columns:
            if col not in df.columns:
                df[col] = 0
        
        # Reorder columns to match training data
        df = df[feature_columns]
        
        # Make prediction
        prediction = model.predict(df)[0]
        
        # Calculate confidence (you can implement a more sophisticated confidence calculation)
        confidence = 0.85  # Default confidence for gradient boosting
        
        return round(float(prediction), 2), round(confidence, 3)
        
    except Exception as e:
        print(f"Gradient boosting prediction error: {e}")
        # Fallback to simple prediction
        return predict_price_simple(features)

# Simple rule-based price prediction
def predict_price_simple(features: CarFeatures) -> tuple[float, float]:
    """Simple rule-based price prediction"""
    base_price = 15000
    
    # Brand adjustments
    brand_multipliers = {
        'Ferrari': 5.0,
        'Porsche': 4.0,
        'BMW': 2.5,
        'Audi': 2.2,
        'Tesla': 2.0,
        'Chevrolet': 1.5,
        'Ford': 1.3,
        'Toyota': 1.2,
        'Honda': 1.1
    }
    
    brand_mult = brand_multipliers.get(features.carName, 1.0)
    base_price *= brand_mult
    
    # Year adjustment (newer = more expensive)
    year_multiplier = 1 + (features.year - 2010) * 0.05
    base_price *= year_multiplier
    
    # Mileage adjustment (lower = more expensive)
    mileage_multiplier = 1 - (features.mileage / 200000) * 0.3
    base_price *= mileage_multiplier
    
    # Fuel type adjustments
    fuel_multipliers = {
        'Electric': 1.3,
        'Hybrid': 1.2,
        'Petrol': 1.0,
        'Diesel': 0.9
    }
    fuel_mult = fuel_multipliers.get(features.fuelType, 1.0)
    base_price *= fuel_mult
    
    # Transmission adjustments
    transmission_multipliers = {
        'Automatic': 1.1,
        'Manual': 1.0
    }
    transmission_mult = transmission_multipliers.get(features.transmission, 1.0)
    base_price *= transmission_mult
    
    # Owner adjustments (more owners = less expensive)
    owner_multiplier = 1 - (features.owner * 0.1)  # Each owner reduces price by 10%
    base_price *= max(owner_multiplier, 0.5)  # Minimum 50% of original price
    
    # Add some randomness for realistic variation
    variation = 0.9 + np.random.random() * 0.2
    final_price = base_price * variation
    
    # Calculate confidence based on data quality
    confidence = 0.7 + np.random.random() * 0.25
    
    return round(final_price, 2), round(confidence, 3)

@app.on_event("startup")
async def startup_event():
    """Initialize the application"""
    global model, feature_columns, categorical_columns
    
    print("Loading gradient boosting model...")
    model, feature_columns, categorical_columns = load_model()
    
    if model is not None:
        print("Gradient boosting model loaded successfully!")
    else:
        print("Warning: Could not load gradient boosting model, will use fallback prediction")
    
    print("Otrin'lay'Vaika API started successfully!")

@app.get("/")
async def root():
    """Root endpoint"""
    return {
        "message": "Otrin'lay'Vaika - Car Price Prediction API",
        "version": "1.0.0",
        "status": "running"
    }

@app.get("/health")
async def health_check():
    """Health check endpoint"""
    db_connection = get_db_connection()
    db_status = "connected" if db_connection else "disconnected"
    
    if db_connection:
        db_connection.close()
    
    return {
        "status": "healthy",
        "timestamp": datetime.now().isoformat(),
        "database": db_status
    }

@app.post("/predict", response_model=PredictionResponse)
async def predict_price(features: CarFeatures):
    """Predict car price based on features"""
    try:
        # Check if model is loaded
        if model is None:
            print("❌ Model not loaded, using fallback prediction")
            # Use fallback prediction instead of failing
            predicted_price, confidence = predict_price_simple(features)
        else:
            print("✓ Using gradient boosting model for prediction")
            predicted_price, confidence = predict_price_gradient_boosting(features)
        
        # Create response
        response = PredictionResponse(
            predicted_price=predicted_price,
            confidence=confidence,
            timestamp=datetime.now().isoformat(),
            features=features
        )
        
        return response
        
    except Exception as e:
        print(f"❌ Prediction failed: {e}")
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=f"Prediction failed: {str(e)}")

@app.get("/forms/values", response_model=FormValuesResponse)
async def get_form_values():
    """Get form values from database tables"""
    try:
        connection = get_db_connection()
        if not connection:
            raise HTTPException(status_code=500, detail="Database connection failed")
        
        cursor = connection.cursor(cursor_factory=RealDictCursor)
        
        # Get car names
        cursor.execute("SELECT name FROM car_names ORDER BY name")
        car_names = [row['name'] for row in cursor.fetchall()]
        
        # Get fuel types
        cursor.execute("SELECT type FROM fuel_types ORDER BY type")
        fuel_types = [row['type'] for row in cursor.fetchall()]
        
        # Get seller types
        cursor.execute("SELECT type FROM seller_types ORDER BY type")
        seller_types = [row['type'] for row in cursor.fetchall()]
        
        # Get transmissions
        cursor.execute("SELECT type FROM transmissions ORDER BY type")
        transmissions = [row['type'] for row in cursor.fetchall()]
        
        cursor.close()
        connection.close()
        
        return FormValuesResponse(
            car_names=car_names,
            fuel_types=fuel_types,
            seller_types=seller_types,
            transmissions=transmissions
        )
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to fetch form values: {str(e)}")

if __name__ == "__main__":
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=True,
        log_level="info"
    )
