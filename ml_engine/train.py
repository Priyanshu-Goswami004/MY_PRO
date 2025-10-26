import numpy as np
from sklearn.ensemble import IsolationForest, RandomForestClassifier
from sklearn.preprocessing import StandardScaler
from sklearn.model_selection import train_test_split
from xgboost import XGBClassifier
import joblib
import json
from datetime import datetime
import hashlib
import os

def generate_synthetic_data(n_samples=10000):
    """Generate synthetic transaction data"""
    np.random.seed(42)
    
    print(f"📊 Generating {n_samples} synthetic transactions...")
    
    n_normal = int(n_samples * 0.8)
    n_fraud = n_samples - n_normal
    
    # Feature names
    feature_names = [
        'amount_normalized', 'gas_price', 'gas_used', 'hour_of_day',
        'day_of_week', 'is_weekend', 'is_night', 'inter_tx_delay',
        'tx_frequency', 'avg_amount', 'unique_recipients_count',
        'amount_to_avg_ratio', 'gas_efficiency', 'is_new_recipient'
    ]
    
    # Normal transactions
    X_normal = np.column_stack([
        np.random.lognormal(0, 1, n_normal),           # amount
        np.random.normal(50, 10, n_normal),            # gas_price
        np.random.normal(21000, 5000, n_normal),       # gas_used
        np.random.randint(0, 24, n_normal),            # hour
        np.random.randint(0, 7, n_normal),             # day
        np.random.binomial(1, 0.3, n_normal),          # weekend
        np.random.binomial(1, 0.25, n_normal),         # night
        np.random.exponential(3600, n_normal),         # delay
        np.random.poisson(5, n_normal),                # frequency
        np.random.lognormal(0, 0.8, n_normal),         # avg_amount
        np.random.poisson(3, n_normal),                # recipients
        np.random.normal(1, 0.3, n_normal),            # ratio
        np.random.normal(0.0001, 0.00003, n_normal),   # efficiency
        np.random.binomial(1, 0.2, n_normal)           # new
    ])
    y_normal = np.zeros(n_normal)
    
    # Fraudulent transactions
    X_fraud = np.column_stack([
        np.random.lognormal(2, 1.5, n_fraud),
        np.random.normal(100, 30, n_fraud),
        np.random.normal(21000, 8000, n_fraud),
        np.random.choice([1, 2, 3, 23], n_fraud),
        np.random.randint(0, 7, n_fraud),
        np.random.binomial(1, 0.5, n_fraud),
        np.random.binomial(1, 0.7, n_fraud),
        np.random.exponential(600, n_fraud),
        np.random.poisson(15, n_fraud),
        np.random.lognormal(0, 0.8, n_fraud),
        np.random.poisson(10, n_fraud),
        np.random.normal(3, 1, n_fraud),
        np.random.normal(0.0002, 0.0001, n_fraud),
        np.random.binomial(1, 0.7, n_fraud)
    ])
    y_fraud = np.ones(n_fraud)
    
    # Combine
    X = np.vstack([X_normal, X_fraud])
    y = np.concatenate([y_normal, y_fraud])
    
    # Shuffle
    idx = np.random.permutation(len(X))
    X = X[idx]
    y = y[idx]
    
    print(f"   ✓ Normal: {n_normal}, Fraud: {n_fraud}")
    
    return X, y, feature_names

def train_models():
    """Train models"""
    os.makedirs('models', exist_ok=True)
    
    print("\n" + "="*60)
    print("🧠 CHAINGUARDIAN AI - MODEL TRAINING")
    print("="*60 + "\n")
    
    X, y, feature_names = generate_synthetic_data(10000)
    
    print(f"📈 Dataset: {len(X)} samples, {X.shape[1]} features\n")
    
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )
    
    print("⚙️  Standardizing features...")
    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled = scaler.transform(X_test)
    
    print("\n🤖 Training models...")
    
    iso_forest = IsolationForest(contamination=0.2, random_state=42, n_estimators=100, n_jobs=-1)
    iso_forest.fit(X_train_scaled)
    print("   ✓ Isolation Forest")
    
    xgb_model = XGBClassifier(n_estimators=100, max_depth=5, learning_rate=0.1, random_state=42, n_jobs=-1)
    xgb_model.fit(X_train_scaled, y_train)
    print("   ✓ XGBoost")
    
    rf_model = RandomForestClassifier(n_estimators=100, max_depth=10, random_state=42, n_jobs=-1)
    rf_model.fit(X_train_scaled, y_train)
    print("   ✓ Random Forest")
    
    # Evaluate
    from sklearn.metrics import accuracy_score, roc_auc_score
    xgb_pred = xgb_model.predict(X_test_scaled)
    xgb_proba = xgb_model.predict_proba(X_test_scaled)[:, 1]
    
    accuracy = accuracy_score(y_test, xgb_pred)
    auc = roc_auc_score(y_test, xgb_proba)
    
    print(f"\n📊 Results:")
    print(f"   Accuracy: {accuracy*100:.2f}%")
    print(f"   ROC-AUC: {auc:.4f}")
    
    # Save models
    print("\n💾 Saving models...")
    joblib.dump(scaler, 'models/scaler.pkl')
    joblib.dump(iso_forest, 'models/isolation_forest.pkl')
    joblib.dump(xgb_model, 'models/xgboost.pkl')
    joblib.dump(rf_model, 'models/random_forest.pkl')
    
    with open('models/feature_names.json', 'w') as f:
        json.dump(feature_names, f)
    
    model_hash = hashlib.sha256(f"xgb_rf_iso_{datetime.now()}".encode()).hexdigest()
    
    metadata = {
        'version': '1.0.0',
        'model_hash': model_hash,
        'trained_at': datetime.now().isoformat(),
        'n_samples': len(X),
        'n_features': len(feature_names),
        'feature_names': feature_names,
        'accuracy': float(accuracy),
        'roc_auc': float(auc)
    }
    
    with open('models/metadata.json', 'w') as f:
        json.dump(metadata, f, indent=2)
    
    print(f"✅ Models saved!")
    print(f"   Hash: {model_hash[:16]}...")
    print("\n" + "="*60)
    print("✨ Training Complete!")
    print("="*60 + "\n")

if __name__ == "__main__":
    train_models()