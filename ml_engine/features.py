import numpy as np
import pandas as pd
from datetime import datetime

class FeatureEngineering:
    """Feature engineering for blockchain transactions"""
    
    def __init__(self):
        self.address_history = {}
        
    def extract_features(self, tx_data):
        """
        Extract features from transaction data
        
        Args:
            tx_data: dict with keys: from, to, amount, timestamp, gas_price, gas_used
            
        Returns:
            dict: Extracted features
        """
        features = {}
        
        # Basic features
        features['amount_normalized'] = float(tx_data.get('amount', 0))
        features['gas_price'] = float(tx_data.get('gas_price', 0))
        features['gas_used'] = float(tx_data.get('gas_used', 21000))
        
        # Time-based features
        timestamp = tx_data.get('timestamp', datetime.now())
        if isinstance(timestamp, str):
            try:
                timestamp = datetime.fromisoformat(timestamp.replace('Z', '+00:00'))
            except:
                timestamp = datetime.now()
        
        features['hour_of_day'] = timestamp.hour
        features['day_of_week'] = timestamp.weekday()
        features['is_weekend'] = int(timestamp.weekday() >= 5)
        features['is_night'] = int(timestamp.hour >= 22 or timestamp.hour <= 6)
        
        # Address-based features
        from_addr = tx_data.get('from', '')
        to_addr = tx_data.get('to', '')
        
        # Update address history
        if from_addr not in self.address_history:
            self.address_history[from_addr] = {
                'tx_count': 0,
                'total_amount': 0,
                'unique_recipients': set(),
                'last_tx_time': None
            }
        
        addr_data = self.address_history[from_addr]
        addr_data['tx_count'] += 1
        addr_data['total_amount'] += features['amount_normalized']
        addr_data['unique_recipients'].add(to_addr)
        
        # Calculate inter-transaction delay
        if addr_data['last_tx_time']:
            time_diff = (timestamp - addr_data['last_tx_time']).total_seconds()
            features['inter_tx_delay'] = time_diff
        else:
            features['inter_tx_delay'] = 0
        
        addr_data['last_tx_time'] = timestamp
        
        # Frequency features
        features['tx_frequency'] = addr_data['tx_count']
        features['avg_amount'] = addr_data['total_amount'] / addr_data['tx_count']
        features['unique_recipients_count'] = len(addr_data['unique_recipients'])
        
        # Derived features
        features['amount_to_avg_ratio'] = (
            features['amount_normalized'] / features['avg_amount'] 
            if features['avg_amount'] > 0 else 0
        )
        
        features['gas_efficiency'] = (
            features['amount_normalized'] / features['gas_used']
            if features['gas_used'] > 0 else 0
        )
        
        # New address flag
        features['is_new_recipient'] = int(to_addr not in addr_data['unique_recipients'])
        
        return features
    
    def features_to_array(self, features_dict):
        """Convert features dict to numpy array in correct order"""
        feature_names = [
            'amount_normalized', 'gas_price', 'gas_used', 'hour_of_day',
            'day_of_week', 'is_weekend', 'is_night', 'inter_tx_delay',
            'tx_frequency', 'avg_amount', 'unique_recipients_count',
            'amount_to_avg_ratio', 'gas_efficiency', 'is_new_recipient'
        ]
        return np.array([features_dict.get(f, 0) for f in feature_names])