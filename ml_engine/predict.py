import json
from datetime import datetime
import hashlib
import random

class FraudDetector:
    """Rule-based fraud detector (No ML required)"""
    
    def __init__(self, model_dir='models'):
        self.metadata = {
            'version': '1.0.0-rules',
            'model_hash': hashlib.sha256(b'rule_based_detector').hexdigest(),
            'trained_at': datetime.now().isoformat(),
            'type': 'rule-based'
        }
        print("✓ Rule-based fraud detector loaded")
    
    def predict(self, tx_data):
        """
        Rule-based fraud prediction
        
        Args:
            tx_data: dict with transaction details
            
        Returns:
            dict with risk_score, label, explanation
        """
        amount = float(tx_data.get('amount', 0))
        gas_price = float(tx_data.get('gas_price', 50))
        timestamp = tx_data.get('timestamp', '')
        
        # Initialize risk score
        risk_score = 0.1
        risk_factors = []
        
        # Rule 1: High amount transactions
        if amount > 5:
            risk_score += 0.35
            risk_factors.append('High transaction amount')
        elif amount > 2:
            risk_score += 0.15
            risk_factors.append('Medium transaction amount')
        
        # Rule 2: High gas price (急ぎの取引)
        if gas_price > 150:
            risk_score += 0.30
            risk_factors.append('Very high gas price')
        elif gas_price > 100:
            risk_score += 0.15
            risk_factors.append('High gas price')
        
        # Rule 3: Unusual hours (night time)
        try:
            hour = datetime.fromisoformat(timestamp.replace('Z', '+00:00')).hour
            if hour >= 23 or hour <= 4:
                risk_score += 0.20
                risk_factors.append('Unusual transaction time (night)')
        except:
            pass
        
        # Rule 4: Random variation (simulate ML uncertainty)
        risk_score += random.uniform(-0.05, 0.05)
        
        # Cap risk score
        risk_score = max(0, min(1.0, risk_score))
        
        # Determine label
        threshold = 0.5
        label = 'suspicious' if risk_score >= threshold else 'normal'
        
        # Create explanation
        explanation = {
            'top_features': [
                {
                    'name': 'Transaction Amount',
                    'impact': float(amount),
                    'direction': 'increases' if amount > 1 else 'decreases'
                },
                {
                    'name': 'Gas Price',
                    'impact': float(gas_price),
                    'direction': 'increases' if gas_price > 50 else 'decreases'
                },
                {
                    'name': 'Risk Factors',
                    'impact': len(risk_factors),
                    'direction': 'increases'
                }
            ],
            'model_scores': {
                'rule_based': float(risk_score),
                'risk_factors': risk_factors
            }
        }
        
        result = {
            'risk_score': float(risk_score),
            'label': label,
            'explanation': explanation,
            'model_version': self.metadata['version'],
            'model_hash': self.metadata['model_hash']
        }
        
        return result

if __name__ == "__main__":
    # Test the detector
    print("\n" + "="*60)
    print("🧪 TESTING RULE-BASED FRAUD DETECTOR")
    print("="*60 + "\n")
    
    detector = FraudDetector()
    
    # Test 1: Normal transaction
    print("Test 1: Normal Transaction")
    test_tx_normal = {
        'from': '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb',
        'to': '0x8f3b2145C5C7d6D8E9F1A2B3C4D5E6F7A8B9C0D1',
        'amount': 0.5,
        'timestamp': '2025-10-19T14:30:00',
        'gas_price': 50,
        'gas_used': 21000
    }
    
    result_normal = detector.predict(test_tx_normal)
    print(f"   Risk Score: {result_normal['risk_score']:.3f}")
    print(f"   Label: {result_normal['label']}")
    print(f"   Factors: {result_normal['explanation']['model_scores']['risk_factors']}\n")
    
    # Test 2: Suspicious transaction
    print("Test 2: Suspicious Transaction")
    test_tx_suspicious = {
        'from': '0x9a2c4185f8b3e2d1c4a5b6c7d8e9f0a1b2c3d4e5',
        'to': '0x1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b',
        'amount': 10.5,
        'timestamp': '2025-10-19T02:30:00',
        'gas_price': 200,
        'gas_used': 21000
    }
    
    result_suspicious = detector.predict(test_tx_suspicious)
    print(f"   Risk Score: {result_suspicious['risk_score']:.3f}")
    print(f"   Label: {result_suspicious['label']}")
    print(f"   Factors: {result_suspicious['explanation']['model_scores']['risk_factors']}")
    
    print("\n" + "="*60)
    print("✨ Testing Complete!")
    print("="*60 + "\n")