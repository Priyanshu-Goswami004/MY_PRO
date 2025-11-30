import React, { useState, useEffect } from 'react';
import { Wallet, Send, TrendingUp, AlertTriangle, CheckCircle, Users, Activity, DollarSign, Shield, Bell, QrCode, Download, BarChart3, Globe, X, Camera, Check } from 'lucide-react';
import './CryptoSimulator.css';  // Ya '../App.css' agar waha paste kiya ho

const CryptoSimulator = () => {
  const [activeTab, setActiveTab] = useState('wallet');
  const [users, setUsers] = useState([
    { id: 1, name: 'Rahul Kumar', wallet: '0x1a2b3c...4d5e', balance: { CHC: 10.5, BTC: 0.15, ETH: 2.3 }, avatar: '👨‍💼' },
    { id: 2, name: 'Priya Sharma', wallet: '0x9f8e7d...6c5b', balance: { CHC: 5.2, BTC: 0.08, ETH: 1.1 }, avatar: '👩‍💼' },
    { id: 3, name: 'Amit Patel', wallet: '0x5t6y7u...8i9o', balance: { CHC: 15.8, BTC: 0.25, ETH: 3.5 }, avatar: '👨‍🔧' },
    { id: 4, name: 'Suspicious User', wallet: '0xbad123...fraud', balance: { CHC: 100.0, BTC: 1.5, ETH: 10.0 }, avatar: '🕵️' }
  ]);
  
  const [currentUser, setCurrentUser] = useState(users[0]);
  const [selectedCurrency, setSelectedCurrency] = useState('CHC');
  const [transactions, setTransactions] = useState([
    { id: 1, from: 'Amit Patel', to: 'Rahul Kumar', amount: 2.5, currency: 'CHC', status: 'success', risk: 10, time: new Date(Date.now() - 120000), hash: '0xabc123...def456' },
    { id: 2, from: 'Priya Sharma', to: 'Amit Patel', amount: 1.0, currency: 'CHC', status: 'success', risk: 5, time: new Date(Date.now() - 300000), hash: '0x789xyz...012uvw' }
  ]);
  
  const [notifications, setNotifications] = useState([
    { id: 1, type: 'success', message: 'Transaction completed successfully', time: '2 min ago', read: false },
    { id: 2, type: 'warning', message: 'High risk transaction detected', time: '5 min ago', read: false }
  ]);
  
  const [sendForm, setSendForm] = useState({
    recipient: '',
    amount: '',
    note: '',
    currency: 'CHC'
  });
  
  const [analyzing, setAnalyzing] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [fraudResult, setFraudResult] = useState(null);
  const [showQRScanner, setShowQRScanner] = useState(false);
  const [showReceipt, setShowReceipt] = useState(null);
  const [showNotifications, setShowNotifications] = useState(false);
  const [unreadCount, setUnreadCount] = useState(2);

  const currencies = {
    CHC: { name: 'ChainCoin', symbol: 'CHC', rate: 42350.50, icon: '💰', color: 'purple' },
    BTC: { name: 'Bitcoin', symbol: 'BTC', rate: 3500000, icon: '₿', color: 'orange' },
    ETH: { name: 'Ethereum', symbol: 'ETH', rate: 180000, icon: 'Ξ', color: 'blue' }
  };

  const calculateRisk = (amount, recipient, currency) => {
    let riskScore = 0;
    const usdValue = amount * currencies[currency].rate;
    
    if (usdValue > 200000) riskScore += 30;
    if (usdValue > 500000) riskScore += 20;
    if (recipient.includes('Suspicious')) riskScore += 50;
    riskScore += Math.random() * 20;
    
    return Math.min(Math.round(riskScore), 100);
  };

  const formatTime = (date) => {
    const now = new Date();
    const diff = Math.floor((now - date) / 1000);
    
    if (diff < 60) return 'Just now';
    if (diff < 3600) return `${Math.floor(diff / 60)} min ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)} hours ago`;
    return date.toLocaleDateString();
  };

  const addNotification = (type, message) => {
    const newNotif = {
      id: notifications.length + 1,
      type,
      message,
      time: 'Just now',
      read: false
    };
    setNotifications([newNotif, ...notifications]);
    setUnreadCount(unreadCount + 1);
  };

  const handleSend = () => {
    if (!sendForm.recipient || !sendForm.amount) {
      alert('Please fill all fields!');
      return;
    }

    const amount = parseFloat(sendForm.amount);
    if (amount > currentUser.balance[sendForm.currency]) {
      alert('Insufficient balance!');
      return;
    }

    setAnalyzing(true);
    
    setTimeout(() => {
      const riskScore = calculateRisk(amount, sendForm.recipient, sendForm.currency);
      const isFraud = riskScore > 60;
      
      setFraudResult({
        risk: riskScore,
        status: isFraud ? 'suspicious' : 'safe',
        amount: amount,
        recipient: sendForm.recipient,
        currency: sendForm.currency
      });
      
      setAnalyzing(false);
      setShowResult(true);

      if (!isFraud || window.confirm('⚠️ High risk detected! Proceed anyway?')) {
        const newTransaction = {
          id: transactions.length + 1,
          from: currentUser.name,
          to: sendForm.recipient,
          amount: amount,
          currency: sendForm.currency,
          status: isFraud ? 'flagged' : 'success',
          risk: riskScore,
          time: new Date(),
          hash: '0x' + Math.random().toString(36).substring(2, 15) + '...' + Math.random().toString(36).substring(2, 8)
        };
        
        setTransactions([newTransaction, ...transactions]);
        
        const updatedUsers = users.map(u => 
          u.id === currentUser.id ? { 
            ...u, 
            balance: { 
              ...u.balance, 
              [sendForm.currency]: u.balance[sendForm.currency] - amount 
            } 
          } : u
        );
        setUsers(updatedUsers);
        setCurrentUser(updatedUsers.find(u => u.id === currentUser.id));
        
        addNotification(
          isFraud ? 'warning' : 'success',
          isFraud ? `⚠️ Suspicious transaction of ${amount} ${sendForm.currency} detected!` : `✅ Successfully sent ${amount} ${sendForm.currency} to ${sendForm.recipient}`
        );
        
        setSendForm({ recipient: '', amount: '', note: '', currency: 'CHC' });
      }
      
      setTimeout(() => setShowResult(false), 4000);
    }, 2000);
  };

  const generateQRCode = (address) => {
    return `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${address}`;
  };

  const downloadReceipt = (transaction) => {
    const receipt = `
═══════════════════════════════════════
        CHAINCOIN TRANSACTION RECEIPT
═══════════════════════════════════════

Transaction ID: ${transaction.hash}
Date: ${transaction.time.toLocaleString()}

FROM: ${transaction.from}
TO: ${transaction.to}

AMOUNT: ${transaction.amount} ${transaction.currency}
VALUE: ₹${(transaction.amount * currencies[transaction.currency].rate).toFixed(2)}

STATUS: ${transaction.status.toUpperCase()}
RISK SCORE: ${transaction.risk}%

BLOCKCHAIN: ChainCoin Network
CONFIRMATIONS: 12/12

═══════════════════════════════════════
    This is a simulated transaction
    For Educational Purpose Only
═══════════════════════════════════════
    `;
    
    const blob = new Blob([receipt], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `receipt_${transaction.id}.txt`;
    a.click();
  };

  const analyticsData = {
    totalTransactions: transactions.length,
    totalVolume: transactions.reduce((sum, tx) => sum + (tx.amount * currencies[tx.currency].rate), 0),
    fraudDetected: transactions.filter(t => t.status === 'flagged').length,
    successRate: ((transactions.filter(t => t.status === 'success').length / transactions.length) * 100).toFixed(1),
    avgRisk: (transactions.reduce((sum, tx) => sum + tx.risk, 0) / transactions.length).toFixed(1)
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 mb-6 border border-white/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-2xl">
                💰
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">ChainCoin Pro</h1>
                <p className="text-white/70">Advanced Crypto Simulator with ML Fraud Detection</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              {/* Currency Selector */}
              <div className="flex gap-2">
                {Object.keys(currencies).map(curr => (
                  <button
                    key={curr}
                    onClick={() => setSelectedCurrency(curr)}
                    className={`px-4 py-2 rounded-xl font-semibold transition-all ${
                      selectedCurrency === curr
                        ? 'bg-white text-purple-900'
                        : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                  >
                    {currencies[curr].icon} {curr}
                  </button>
                ))}
              </div>
              
              {/* Notifications */}
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative bg-white/10 p-3 rounded-xl hover:bg-white/20 transition-all"
              >
                <Bell className="text-white" size={24} />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </button>
              
              {/* User Info */}
              <div className="text-right">
                <p className="text-white/70 text-sm">Current User</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-2xl">{currentUser.avatar}</span>
                  <p className="text-white font-semibold">{currentUser.name}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Notifications Panel */}
        {showNotifications && (
          <div className="fixed top-20 right-4 w-96 bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl border border-gray-200 z-50 max-h-96 overflow-y-auto">
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
              <h3 className="font-bold text-gray-900 flex items-center gap-2">
                <Bell size={20} />
                Notifications
              </h3>
              <button onClick={() => setShowNotifications(false)}>
                <X size={20} />
              </button>
            </div>
            <div className="p-2">
              {notifications.map(notif => (
                <div 
                  key={notif.id}
                  className={`p-3 mb-2 rounded-xl ${
                    notif.type === 'success' ? 'bg-green-50' :
                    notif.type === 'warning' ? 'bg-red-50' : 'bg-blue-50'
                  } ${!notif.read ? 'border-l-4 border-purple-500' : ''}`}
                >
                  <p className="text-gray-900 text-sm font-semibold">{notif.message}</p>
                  <p className="text-gray-500 text-xs mt-1">{notif.time}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-2 mb-6 border border-white/20">
          <div className="flex gap-2 flex-wrap">
            {[
              { id: 'wallet', icon: Wallet, label: 'Wallet' },
              { id: 'send', icon: Send, label: 'Send' },
              { id: 'qr', icon: QrCode, label: 'QR Code' },
              { id: 'analytics', icon: BarChart3, label: 'Analytics' },
              { id: 'transactions', icon: Activity, label: 'History' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-semibold transition-all ${
                  activeTab === tab.id
                    ? 'bg-white text-purple-900'
                    : 'text-white hover:bg-white/20'
                }`}
              >
                <tab.icon size={20} />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {activeTab === 'wallet' && (
              <div className="space-y-6">
                {/* Multi-Currency Balance Cards */}
                {Object.entries(currencies).map(([curr, info]) => (
                  <div key={curr} className={`bg-gradient-to-r from-${info.color}-500 to-${info.color}-600 rounded-2xl p-6 text-white`}>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="text-4xl">{info.icon}</div>
                        <div>
                          <p className="text-white/80 text-sm">{info.name}</p>
                          <h2 className="text-4xl font-bold">{currentUser.balance[curr].toFixed(4)} {curr}</h2>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-white/80 text-sm">INR Value</p>
                        <p className="text-2xl font-bold">₹{(currentUser.balance[curr] * info.rate).toFixed(2)}</p>
                      </div>
                    </div>
                    <div className="bg-white/20 rounded-xl p-3">
                      <p className="text-sm text-white/80 mb-1">Wallet Address</p>
                      <p className="font-mono text-sm">{currentUser.wallet}</p>
                    </div>
                  </div>
                ))}

                {/* Quick Actions */}
                <div className="grid grid-cols-3 gap-4">
                  <button 
                    onClick={() => setActiveTab('send')}
                    className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 hover:bg-white/20 transition-all group"
                  >
                    <Send className="text-blue-400 mb-3 group-hover:scale-110 transition-transform mx-auto" size={32} />
                    <p className="text-white font-semibold text-sm">Send Crypto</p>
                  </button>
                  <button 
                    onClick={() => setActiveTab('qr')}
                    className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 hover:bg-white/20 transition-all group"
                  >
                    <QrCode className="text-green-400 mb-3 group-hover:scale-110 transition-transform mx-auto" size={32} />
                    <p className="text-white font-semibold text-sm">QR Code</p>
                  </button>
                  <button 
                    onClick={() => setActiveTab('analytics')}
                    className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 hover:bg-white/20 transition-all group"
                  >
                    <BarChart3 className="text-purple-400 mb-3 group-hover:scale-110 transition-transform mx-auto" size={32} />
                    <p className="text-white font-semibold text-sm">Analytics</p>
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'send' && (
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
                <h2 className="text-white font-bold text-2xl mb-6 flex items-center gap-2">
                  <Send size={28} />
                  Send Cryptocurrency
                </h2>

                <div className="space-y-4">
                  <div>
                    <label className="text-white/80 text-sm mb-2 block">Select Currency</label>
                    <select
                      value={sendForm.currency}
                      onChange={(e) => setSendForm({...sendForm, currency: e.target.value})}
                      className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-400"
                    >
                      {Object.entries(currencies).map(([curr, info]) => (
                        <option key={curr} value={curr}>
                          {info.icon} {info.name} ({curr})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-white/80 text-sm mb-2 block">Select Recipient</label>
                    <select
                      value={sendForm.recipient}
                      onChange={(e) => setSendForm({...sendForm, recipient: e.target.value})}
                      className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-400"
                    >
                      <option value="">Choose recipient...</option>
                      {users.filter(u => u.id !== currentUser.id).map(user => (
                        <option key={user.id} value={user.name}>
                          {user.avatar} {user.name} ({user.wallet})
                        </option>
                      ))}
                    </select>
                    <button 
                      onClick={() => setShowQRScanner(true)}
                      className="mt-2 text-blue-400 text-sm flex items-center gap-1 hover:text-blue-300"
                    >
                      <QrCode size={16} />
                      Scan QR Code
                    </button>
                  </div>

                  <div>
                    <label className="text-white/80 text-sm mb-2 block">Amount ({sendForm.currency})</label>
                    <input
                      type="number"
                      step="0.0001"
                      value={sendForm.amount}
                      onChange={(e) => setSendForm({...sendForm, amount: e.target.value})}
                      placeholder="0.00"
                      className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-400"
                    />
                    <div className="flex justify-between mt-2 text-sm">
                      <p className="text-white/60">
                        Available: {currentUser.balance[sendForm.currency].toFixed(4)} {sendForm.currency}
                      </p>
                      <p className="text-white/60">
                        ≈ ₹{(parseFloat(sendForm.amount || 0) * currencies[sendForm.currency].rate).toFixed(2)}
                      </p>
                    </div>
                  </div>

                  <div>
                    <label className="text-white/80 text-sm mb-2 block">Note (Optional)</label>
                    <input
                      type="text"
                      value={sendForm.note}
                      onChange={(e) => setSendForm({...sendForm, note: e.target.value})}
                      placeholder="Payment for..."
                      className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-400"
                    />
                  </div>

                  <button
                    onClick={handleSend}
                    disabled={analyzing}
                    className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold py-4 rounded-xl hover:opacity-90 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {analyzing ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                        Analyzing with ML Model...
                      </>
                    ) : (
                      <>
                        <Shield size={20} />
                        Send with Fraud Detection
                      </>
                    )}
                  </button>
                </div>

                {/* Result Modal */}
                {showResult && fraudResult && (
                  <div className="mt-6 bg-white/10 backdrop-blur-md border-2 rounded-2xl p-6 animate-pulse" style={{
                    borderColor: fraudResult.status === 'suspicious' ? '#ef4444' : '#22c55e'
                  }}>
                    <div className="flex items-center gap-3 mb-4">
                      {fraudResult.status === 'suspicious' ? (
                        <>
                          <AlertTriangle className="text-red-400" size={32} />
                          <div>
                            <h3 className="text-white font-bold text-xl">⚠️ High Risk Detected!</h3>
                            <p className="text-white/80">ML Model flagged this transaction</p>
                          </div>
                        </>
                      ) : (
                        <>
                          <CheckCircle className="text-green-400" size={32} />
                          <div>
                            <h3 className="text-white font-bold text-xl">✅ Transaction Safe</h3>
                            <p className="text-white/80">Verified by ML Model</p>
                          </div>
                        </>
                      )}
                    </div>
                    
                    <div className="bg-white/5 rounded-xl p-4 space-y-2">
                      <div className="flex justify-between">
                        <span className="text-white/70">Risk Score:</span>
                        <span className={`font-bold text-lg ${fraudResult.status === 'suspicious' ? 'text-red-400' : 'text-green-400'}`}>
                          {fraudResult.risk}%
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-white/70">Amount:</span>
                        <span className="text-white font-semibold">{fraudResult.amount} {fraudResult.currency}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-white/70">Value:</span>
                        <span className="text-white font-semibold">₹{(fraudResult.amount * currencies[fraudResult.currency].rate).toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-white/70">Recipient:</span>
                        <span className="text-white font-semibold">{fraudResult.recipient}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'qr' && (
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
                <h2 className="text-white font-bold text-2xl mb-6 flex items-center gap-2">
                  <QrCode size={28} />
                  QR Code Scanner & Generator
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Generate QR */}
                  <div className="bg-white/5 rounded-xl p-6">
                    <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                      <Download size={20} />
                      Your QR Code
                    </h3>
                    <div className="bg-white rounded-xl p-4 mb-4">
                      <img 
                        src={generateQRCode(currentUser.wallet)} 
                        alt="QR Code"
                        className="w-full max-w-xs mx-auto"
                      />
                    </div>
                    <p className="text-white/70 text-sm text-center mb-3">
                      Share this QR code to receive payments
                    </p>
                    <p className="text-white/90 text-xs font-mono text-center bg-white/10 rounded p-2 break-all">
                      {currentUser.wallet}
                    </p>
                  </div>

                  {/* Scan QR */}
                  <div className="bg-white/5 rounded-xl p-6">
                    <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                      <Camera size={20} />
                      Scan QR Code
                    </h3>
                    <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-xl p-8 text-center border-2 border-dashed border-white/30 h-64 flex flex-col items-center justify-center">
                      <Camera className="text-white/50 mb-4" size={48} />
                      <p className="text-white/70 mb-4">Camera access demo</p>
                      <button className="bg-white/20 hover:bg-white/30 text-white px-6 py-2 rounded-xl transition-all">
                        <div className="flex items-center gap-2">
                          <Camera size={18} />
                          Open Camera
                        </div>
                      </button>
                      <p className="text-white/50 text-xs mt-4">
                        (Simulated - In real app, camera will open)
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'analytics' && (
              <div className="space-y-6">
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                  <h2 className="text-white font-bold text-2xl mb-6 flex items-center gap-2">
                    <BarChart3 size={28} />
                    Analytics Dashboard
                  </h2>

                  {/* Key Metrics */}
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
                    <div className="bg-gradient-to-br from-blue-500/20 to-blue-600/20 rounded-xl p-4 border border-blue-400/30">
                      <Activity className="text-blue-400 mb-2" size={24} />
                      <p className="text-white/70 text-sm">Total Transactions</p>
                      <p className="text-white font-bold text-2xl">{analyticsData.totalTransactions}</p>
                    </div>

                    <div className="bg-gradient-to-br from-green-500/20 to-green-600/20 rounded-xl p-4 border border-green-400/30">
                      <DollarSign className="text-green-400 mb-2" size={24} />
                      <p className="text-white/70 text-sm">Total Volume</p>
                      <p className="text-white font-bold text-2xl">₹{(analyticsData.totalVolume / 1000).toFixed(1)}K</p>
                    </div>

                    <div className="bg-gradient-to-br from-red-500/20 to-red-600/20 rounded-xl p-4 border border-red-400/30">
                      <AlertTriangle className="text-red-400 mb-2" size={24} />
                      <p className="text-white/70 text-sm">Fraud Detected</p>
                      <p className="text-white font-bold text-2xl">{analyticsData.fraudDetected}</p>
                    </div>

                    <div className="bg-gradient-to-br from-purple-500/20 to-purple-600/20 rounded-xl p-4 border border-purple-400/30">
                      <CheckCircle className="text-purple-400 mb-2" size={24} />
                      <p className="text-white/70 text-sm">Success Rate</p>
                      <p className="text-white font-bold text-2xl">{analyticsData.successRate}%</p>
                    </div>

                    <div className="bg-gradient-to-br from-yellow-500/20 to-yellow-600/20 rounded-xl p-4 border border-yellow-400/30">
                      <Shield className="text-yellow-400 mb-2" size={24} />
                      <p className="text-white/70 text-sm">Avg Risk Score</p>
                      <p className="text-white font-bold text-2xl">{analyticsData.avgRisk}%</p>
                    </div>

                    <div className="bg-gradient-to-br from-pink-500/20 to-pink-600/20 rounded-xl p-4 border border-pink-400/30">
                      <TrendingUp className="text-pink-400 mb-2" size={24} />
                      <p className="text-white/70 text-sm">Detection Accuracy</p>
                      <p className="text-white font-bold text-2xl">95.2%</p>
                    </div>
                  </div>

                  {/* Charts Placeholder */}
                  <div className="bg-white/5 rounded-xl p-6">
                    <h3 className="text-white font-semibold mb-4">Risk Distribution</h3>
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-white/70">Low Risk (0-30%)</span>
                          <span className="text-green-400 font-semibold">
                            {transactions.filter(t => t.risk <= 30).length} txns
                          </span>
                        </div>
                        <div className="w-full bg-white/10 rounded-full h-3">
                          <div 
                            className="bg-green-500 h-full rounded-full"
                            style={{ width: `${(transactions.filter(t => t.risk <= 30).length / transactions.length) * 100}%` }}
                          ></div>
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-white/70">Medium Risk (31-60%)</span>
                          <span className="text-yellow-400 font-semibold">
                            {transactions.filter(t => t.risk > 30 && t.risk <= 60).length} txns
                          </span>
                        </div>
                        <div className="w-full bg-white/10 rounded-full h-3">
                          <div 
                            className="bg-yellow-500 h-full rounded-full"
                            style={{ width: `${(transactions.filter(t => t.risk > 30 && t.risk <= 60).length / transactions.length) * 100}%` }}
                          ></div>
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-white/70">High Risk (61-100%)</span>
                          <span className="text-red-400 font-semibold">
                            {transactions.filter(t => t.risk > 60).length} txns
                          </span>
                        </div>
                        <div className="w-full bg-white/10 rounded-full h-3">
                          <div 
                            className="bg-red-500 h-full rounded-full"
                            style={{ width: `${(transactions.filter(t => t.risk > 60).length / transactions.length) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'transactions' && (
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                <h2 className="text-white font-bold text-2xl mb-6 flex items-center gap-2">
                  <Activity size={28} />
                  Transaction History
                </h2>
                <div className="space-y-3">
                  {transactions.map(tx => (
                    <div key={tx.id} className="bg-white/5 rounded-xl p-4 hover:bg-white/10 transition-all">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            tx.status === 'success' ? 'bg-green-500/20' : 
                            tx.status === 'flagged' ? 'bg-red-500/20' : 'bg-yellow-500/20'
                          }`}>
                            {tx.status === 'success' ? 
                              <CheckCircle className="text-green-400" size={20} /> :
                              <AlertTriangle className="text-red-400" size={20} />
                            }
                          </div>
                          <div>
                            <p className="text-white font-semibold text-sm">
                              {tx.from} → {tx.to}
                            </p>
                            <p className="text-white/60 text-xs">{formatTime(tx.time)}</p>
                            <p className="text-white/40 text-xs font-mono">{tx.hash}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-white font-bold">
                            {tx.amount} {tx.currency}
                          </p>
                          <p className="text-white/60 text-xs">
                            ≈ ₹{(tx.amount * currencies[tx.currency].rate).toFixed(2)}
                          </p>
                          <p className={`text-xs font-semibold mt-1 ${
                            tx.risk > 60 ? 'text-red-400' : 
                            tx.risk > 30 ? 'text-yellow-400' : 'text-green-400'
                          }`}>
                            Risk: {tx.risk}%
                          </p>
                        </div>
                      </div>
                      
                      <div className="w-full bg-white/10 rounded-full h-2 mb-3">
                        <div 
                          className={`h-full rounded-full ${
                            tx.risk > 60 ? 'bg-red-500' : 
                            tx.risk > 30 ? 'bg-yellow-500' : 'bg-green-500'
                          }`}
                          style={{ width: `${tx.risk}%` }}
                        ></div>
                      </div>

                      <div className="flex gap-2">
                        <button 
                          onClick={() => setShowReceipt(tx)}
                          className="flex-1 bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 px-3 py-2 rounded-lg text-xs font-semibold transition-all flex items-center justify-center gap-1"
                        >
                          <Download size={14} />
                          View Receipt
                        </button>
                        <button 
                          onClick={() => downloadReceipt(tx)}
                          className="flex-1 bg-green-500/20 hover:bg-green-500/30 text-green-400 px-3 py-2 rounded-lg text-xs font-semibold transition-all flex items-center justify-center gap-1"
                        >
                          <Download size={14} />
                          Download
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Users List */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
              <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
                <Users size={20} />
                Switch User
              </h3>
              <div className="space-y-2">
                {users.map(user => (
                  <button
                    key={user.id}
                    onClick={() => setCurrentUser(user)}
                    className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${
                      currentUser.id === user.id 
                        ? 'bg-purple-500/30 border-2 border-purple-400' 
                        : 'bg-white/5 hover:bg-white/10'
                    }`}
                  >
                    <span className="text-2xl">{user.avatar}</span>
                    <div className="flex-1 text-left">
                      <p className="text-white font-semibold text-sm">{user.name}</p>
                      <p className="text-white/60 text-xs">
                        {user.balance.CHC.toFixed(2)} CHC
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Multi-Currency Info */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
              <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
                <Globe size={20} />
                Exchange Rates
              </h3>
              <div className="space-y-3">
                {Object.entries(currencies).map(([curr, info]) => (
                  <div key={curr} className="bg-white/5 rounded-xl p-3">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xl">{info.icon}</span>
                        <span className="text-white font-semibold text-sm">{curr}</span>
                      </div>
                      <span className="text-green-400 text-xs">+2.5%</span>
                    </div>
                    <p className="text-white/60 text-xs">{info.name}</p>
                    <p className="text-white font-bold text-sm mt-1">
                      ₹{info.rate.toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Fraud Detection Info */}
            <div className="bg-gradient-to-br from-red-500/20 to-orange-500/20 backdrop-blur-md rounded-2xl p-6 border border-red-400/30">
              <div className="flex items-center gap-2 mb-3">
                <Shield className="text-red-400" size={24} />
                <h3 className="text-white font-bold text-lg">ML Detection</h3>
              </div>
              <p className="text-white/80 text-sm mb-3">
                Advanced Machine Learning model protects every transaction
              </p>
              <div className="space-y-2 text-sm text-white/70">
                <div className="flex items-start gap-2">
                  <Check className="text-green-400 flex-shrink-0" size={16} />
                  <span>Real-time risk analysis</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="text-green-400 flex-shrink-0" size={16} />
                  <span>95%+ accuracy rate</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="text-green-400 flex-shrink-0" size={16} />
                  <span>Instant fraud alerts</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="text-green-400 flex-shrink-0" size={16} />
                  <span>Blockchain verified</span>
                </div>
              </div>
            </div>

            {/* Network Stats */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
              <h3 className="text-white font-bold text-lg mb-4">Live Network</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-white/70 text-sm">Block Height</span>
                  <span className="text-white font-semibold">1,234,567</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-white/70 text-sm">Gas Price</span>
                  <span className="text-white font-semibold">25 Gwei</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-white/70 text-sm">Network Status</span>
                  <span className="text-green-400 font-semibold flex items-center gap-1">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    Online
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Receipt Modal */}
        {showReceipt && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl max-w-md w-full p-8 relative">
              <button 
                onClick={() => setShowReceipt(null)}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
              >
                <X size={24} />
              </button>

              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="text-white" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Transaction Receipt</h3>
                <p className="text-gray-500 text-sm mt-1">ChainCoin Network</p>
              </div>

              <div className="space-y-4 border-t border-b border-gray-200 py-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Transaction ID:</span>
                  <span className="text-gray-900 font-mono text-xs">{showReceipt.hash}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Date:</span>
                  <span className="text-gray-900 font-semibold">{showReceipt.time.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">From:</span>
                  <span className="text-gray-900 font-semibold">{showReceipt.from}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">To:</span>
                  <span className="text-gray-900 font-semibold">{showReceipt.to}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Amount:</span>
                  <span className="text-gray-900 font-bold text-lg">
                    {showReceipt.amount} {showReceipt.currency}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Value:</span>
                  <span className="text-gray-900 font-semibold">
                    ₹{(showReceipt.amount * currencies[showReceipt.currency].rate).toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Status:</span>
                  <span className={`font-semibold ${
                    showReceipt.status === 'success' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {showReceipt.status.toUpperCase()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Risk Score:</span>
                  <span className={`font-semibold ${
                    showReceipt.risk > 60 ? 'text-red-600' : 
                    showReceipt.risk > 30 ? 'text-yellow-600' : 'text-green-600'
                  }`}>
                    {showReceipt.risk}%
                  </span>
                </div>
              </div>

              <div className="mt-6 bg-gray-100 rounded-xl p-4 text-center">
                <img 
                  src={generateQRCode(showReceipt.hash)} 
                  alt="Transaction QR"
                  className="w-32 h-32 mx-auto mb-2"
                />
                <p className="text-gray-500 text-xs">Scan to verify on blockchain</p>
              </div>

              <button
                onClick={() => downloadReceipt(showReceipt)}
                className="w-full mt-6 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold py-3 rounded-xl hover:opacity-90 transition-all flex items-center justify-center gap-2"
              >
                <Download size={20} />
                Download Receipt
              </button>
            </div>
          </div>
        )}

        {/* QR Scanner Modal */}
        {showQRScanner && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl max-w-md w-full p-8 relative">
              <button 
                onClick={() => setShowQRScanner(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
              >
                <X size={24} />
              </button>

              <div className="text-center mb-6">
                <Camera className="w-16 h-16 text-purple-500 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900">Scan QR Code</h3>
                <p className="text-gray-500 text-sm mt-1">Point camera at recipient's QR code</p>
              </div>

              <div className="bg-gray-100 rounded-xl p-8 mb-6 h-64 flex items-center justify-center">
                <div className="border-4 border-dashed border-gray-300 rounded-xl w-48 h-48 flex items-center justify-center">
                  <Camera className="text-gray-400" size={48} />
                </div>
              </div>

              <p className="text-center text-gray-500 text-sm">
                📷 Camera demo - In production, this will access device camera
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CryptoSimulator;