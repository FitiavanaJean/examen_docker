#!/usr/bin/env python3
"""
Test script for the gradient boosting model
"""

import pickle
import pandas as pd
import numpy as np
from sklearn.preprocessing import LabelEncoder

def test_model():
    """Test the loaded model with sample data"""
    try:
        # Load the model
        print("Loading model...")
        with open('gradient_boosting_model.pkl', 'rb') as f:
            model = pickle.load(f)
        print("✓ Model loaded successfully")
        
        # Load feature columns
        with open('feature_columns.pkl', 'rb') as f:
            feature_columns = pickle.load(f)
        print("✓ Feature columns loaded successfully")
        
        # Load categorical columns
        with open('categorical_columns.pkl', 'rb') as f:
            categorical_columns = pickle.load(f)
        print("✓ Categorical columns loaded successfully")
        
        print(f"Feature columns: {feature_columns}")
        print(f"Categorical columns: {categorical_columns}")
        
        # Test with sample data
        test_data = {
            'Car_Name': ['swift'],
            'Year': [2015],
            'Kms_Driven': [50000],
            'Fuel_Type': ['Petrol'],
            'Seller_Type': ['Dealer'],
            'Transmission': ['Manual'],
            'Owner': [0]
        }
        
        df = pd.DataFrame(test_data)
        print(f"\nTest data:\n{df}")
        
        # Make prediction
        prediction = model.predict(df)
        print(f"\n✓ Prediction successful: {prediction[0]:.2f}")
        
        return True
        
    except Exception as e:
        print(f"✗ Error: {e}")
        return False

if __name__ == "__main__":
    print("Testing Gradient Boosting Model...")
    success = test_model()
    if success:
        print("\n🎉 Model test completed successfully!")
    else:
        print("\n❌ Model test failed!")
