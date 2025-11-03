from fastapi import FastAPI, HTTPException, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
import sys
import os
from datetime import datetime
import hashlib
import json

# FIX PATH ISSUES
current_dir = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, current_dir)

# Add ML engine to path
ml_engine_path = os.path.abspath(os.path.join(current_dir, '../../ml_engine'))
if os.path.exists(ml_engine_path):
    sys.path.insert(0, ml_engine_path)

# Try to import ML engine
try:
    from predict import FraudDetector
    ML_AVAILABLE = True
    print("✓ ML Engine loaded successfully")
except Exception as e:
    ML_AVAILABLE = False
    print(f"⚠ ML Engine not available: {e}")

# Import database from same folder
try:
    from database import Database
    print("✓ Database module imported")
except ImportError as e:
    print(f"❌ Cannot import Database: {e}")
    print(f"Current directory: {current_dir}")
    print(f"Files in directory: {os.listdir(current_dir)}")
    raise

app = FastAPI(
    title="ChainGuardian API",
    version="1.0.0",
    description="Blockchain Fraud Detection System"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize components
print("🚀 Initializing components...")
db = Database()

# Initialize ML engine if available
if ML_AVAILABLE:
    try:
        fraud_detector = FraudDetector()
        print("✓ ML Fraud Detector initialized")
    except Exception as e:
        ML_AVAILABLE = False
        print(f"⚠ Could not load ML models: {e}")

# Pydantic models
class Transaction(BaseModel):
    txHash: str
    from_address: str
    to_address: str
    amount: float
    timestamp: Optional[str] = None
    gas_price: Optional[float] = 50.0
    gas_used: Optional[int] = 21000

# Fallback fraud detection
def fallback_fraud_detection(amount, gas_price):
    """Fallback rule-based detection"""
    risk_score = 0.0
    reasons = []
    
    if amount > 15:
        risk_score += 0.5
        reasons.append(f"Very high amount: {amount} ETH")
    elif amount > 10:
        risk_score += 0.35
        reasons.append(f"High amount: {amount} ETH")
    elif amount > 5:
        risk_score += 0.15
        reasons.append(f"Medium amount: {amount} ETH")
    
    if gas_price > 300:
        risk_score += 0.4
        reasons.append(f"Very high gas: {gas_price}")
    elif gas_price > 200:
        risk_score += 0.25
        reasons.append(f"High gas: {gas_price}")
    elif gas_price > 100:
        risk_score += 0.1
        reasons.append(f"Medium gas: {gas_price}")
    
    risk_score = min(risk_score, 1.0)
    label = "suspicious" if risk_score >= 0.5 else "normal"
    
    return {
        'risk_score': risk_score,
        'label': label,
        'explanation': {'top_features': reasons, 'model_scores': {}},
        'model_version': 'fallback-v1',
        'model_hash': 'N/A'
    }

@app.get("/")
async def root():
    return {
        "message": "ChainGuardian API",
        "version": "1.0.0",
        "status": "operational",
        "services": {
            "ml_engine": ML_AVAILABLE,
            "blockchain": False,
            "database": True
        }
    }

@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "timestamp": datetime.now().isoformat(),
        "ml_engine": ML_AVAILABLE
    }

@app.post("/api/tx")
async def process_transaction(tx: Transaction, background_tasks: BackgroundTasks = None):
    """Process incoming transaction and detect fraud"""
    print(f"\n📥 Processing: {tx.txHash[:12]}...")
    
    try:
        tx_data = {
            'from': tx.from_address,
            'to': tx.to_address,
            'amount': tx.amount,
            'timestamp': tx.timestamp or datetime.now().isoformat(),
            'gas_price': tx.gas_price,
            'gas_used': tx.gas_used
        }
        
        # Get fraud prediction
        if ML_AVAILABLE:
            try:
                prediction = fraud_detector.predict(tx_data)
                print(f"🤖 ML: {prediction['label']} (Risk: {prediction['risk_score']:.2%})")
            except Exception as e:
                print(f"⚠ ML failed, using fallback: {e}")
                prediction = fallback_fraud_detection(tx.amount, tx.gas_price)
        else:
            prediction = fallback_fraud_detection(tx.amount, tx.gas_price)
        
        # Normalize label
        is_fraud = prediction['label'] in ['suspicious', 'fraud']
        normalized_label = 'suspicious' if is_fraud else 'normal'
        
        # Store transaction
        tx_record = {
            'txHash': tx.txHash,
            'from': tx.from_address,
            'to': tx.to_address,
            'amount': tx.amount,
            'gasPrice': tx.gas_price,
            'gasUsed': tx.gas_used,
            'timestamp': tx_data['timestamp'],
            'riskScore': prediction['risk_score'],
            'label': normalized_label,
            'isSuspicious': is_fraud,
            'modelVersion': prediction.get('model_version', 'unknown'),
            'processed_at': datetime.now().isoformat()
        }
        
        db.save_transaction(tx_record)
        
        alert_registered = False
        signature_hash = None
        
        # Create alert if fraud
        if is_fraud:
            fraud_signature = {
                'txHash': tx.txHash,
                'flaggedAddress': tx.from_address,
                'riskScore': prediction['risk_score'],
                'timestamp': tx_data['timestamp'],
                'modelVersion': prediction.get('model_version', 'unknown'),
                'explanation': prediction.get('explanation', {})
            }
            
            signature_hash = hashlib.sha256(
                json.dumps(fraud_signature, sort_keys=True).encode()
            ).hexdigest()
            
            severity = 2 if prediction['risk_score'] >= 0.8 else 1
            
            alert_record = {
                'sigHash': signature_hash,
                'txHash': tx.txHash,
                'flaggedAddress': tx.from_address,
                'riskScore': prediction['risk_score'],
                'severity': severity,
                'explanation': prediction.get('explanation', {}),
                'timestamp': datetime.now().isoformat(),
                'status': 'active'
            }
            
            db.save_alert(alert_record)
            alert_registered = True
            print(f"🚨 FRAUD! Risk: {prediction['risk_score']:.2%}")
        else:
            print(f"✅ Normal - Risk: {prediction['risk_score']:.2%}")
        
        return {
            'success': True,
            'txHash': tx.txHash,
            'riskScore': prediction['risk_score'],
            'label': normalized_label,
            'isSuspicious': is_fraud,
            'explanation': prediction.get('explanation', {}),
            'alertRegistered': alert_registered,
            'signatureHash': signature_hash,
            'mlEngine': 'active' if ML_AVAILABLE else 'fallback'
        }
        
    except Exception as e:
        print(f"❌ Error: {e}")
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/txs")
async def get_transactions(limit: int = 50):
    """Get recent transactions"""
    try:
        txs = db.get_transactions(limit)
        return {'transactions': txs, 'count': len(txs)}
    except Exception as e:
        print(f"❌ Error: {e}")
        return {'transactions': [], 'count': 0}

@app.get("/api/alerts")
async def get_alerts(limit: int = 50):
    """Get recent alerts"""
    try:
        alerts = db.get_alerts(limit)
        return {'alerts': alerts, 'count': len(alerts)}
    except Exception as e:
        print(f"❌ Error: {e}")
        return {'alerts': [], 'count': 0}

@app.get("/api/alerts/{sig_hash}")
async def get_alert_detail(sig_hash: str):
    """Get alert details"""
    try:
        alert = db.get_alert_by_hash(sig_hash)
        if not alert:
            raise HTTPException(status_code=404, detail="Alert not found")
        return alert
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/stats")
async def get_stats():
    """Get system statistics"""
    try:
        stats = db.get_statistics()
        return stats
    except Exception as e:
        print(f"❌ Error: {e}")
        return {'totalTx': 0, 'fraudDetected': 0, 'accuracy': 0, 'activeAlerts': 0}

@app.delete("/api/clear-all")
async def clear_all_data():
    """Clear all data"""
    try:
        tx_result = db.transactions.delete_many({})
        alert_result = db.alerts.delete_many({})
        return {
            'success': True,
            'message': 'All data cleared',
            'transactions_deleted': tx_result.deleted_count,
            'alerts_deleted': alert_result.deleted_count
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/model/status")
async def get_model_status():
    """Get ML model information"""
    if ML_AVAILABLE:
        try:
            return {
                "status": "active",
                "type": "ML-based",
                "metadata": fraud_detector.metadata if hasattr(fraud_detector, 'metadata') else {},
                "version": fraud_detector.metadata.get('version', '1.0') if hasattr(fraud_detector, 'metadata') else '1.0'
            }
        except:
            pass
    
    return {
        "status": "fallback",
        "type": "rule-based",
        "version": "1.0",
        "description": "Using fallback detection"
    }

if __name__ == "__main__":
    import uvicorn
    print("\n" + "="*70)
    print("🛡️  ChainGuardian API")
    print("="*70)
    print(f"🤖 ML Engine: {'Active ✓' if ML_AVAILABLE else 'Fallback'}")
    print("📡 API: http://localhost:8000")
    print("📚 Docs: http://localhost:8000/docs")
    print("="*70 + "\n")
    
    uvicorn.run(app, host="0.0.0.0", port=8000, log_level="info")