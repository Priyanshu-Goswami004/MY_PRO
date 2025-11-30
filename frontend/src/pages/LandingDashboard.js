import React, { useState } from 'react';
import { Shield, Wallet, BarChart3, Activity, TrendingUp, Lock, Zap, Globe, ChevronRight, Sparkles } from 'lucide-react';

const LandingDashboard = () => {
  const [hoveredCard, setHoveredCard] = useState(null);

  const handleNavigate = (type) => {
    if (type === 'simulation') {
      window.location.href = '/simulation';
    } else if (type === 'analysis') {
      window.location.href = '/analysis';
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #1e1b4b 0%, #581c87 50%, #1e1b4b 100%)',
      position: 'relative',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", sans-serif',
      color: '#fff'
    }}>
      {/* Animated Background Blobs */}
      <div style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none'
      }}>
        <div style={{
          position: 'absolute',
          width: '384px',
          height: '384px',
          background: '#8b5cf6',
          opacity: 0.2,
          borderRadius: '9999px',
          filter: 'blur(96px)',
          top: '-192px',
          left: '-192px'
        }}></div>
        <div style={{
          position: 'absolute',
          width: '384px',
          height: '384px',
          background: '#3b82f6',
          opacity: 0.2,
          borderRadius: '9999px',
          filter: 'blur(96px)',
          bottom: '-192px',
          right: '-192px'
        }}></div>
      </div>

      {/* Header */}
      <header style={{
        position: 'relative',
        zIndex: 10,
        borderBottom: '1px solid rgba(139, 92, 246, 0.3)',
        background: 'rgba(0, 0, 0, 0.3)',
        backdropFilter: 'blur(10px)'
      }}>
        <div style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '1.5rem 2rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ position: 'relative' }}>
              <Shield style={{ width: '40px', height: '40px', color: '#a78bfa' }} />
              <div style={{
                position: 'absolute',
                top: '-4px',
                right: '-4px',
                width: '12px',
                height: '12px',
                background: '#10b981',
                borderRadius: '9999px',
                border: '2px solid #1e1b4b'
              }}></div>
            </div>
            <div>
              <h1 style={{ fontSize: '1.5rem', fontWeight: 700 }}>ChainGuardian AI</h1>
              <p style={{ fontSize: '0.875rem', color: '#a78bfa', marginTop: '0.25rem' }}>Blockchain Security Platform</p>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              background: 'rgba(255, 255, 255, 0.05)',
              backdropFilter: 'blur(10px)',
              padding: '0.5rem 1rem',
              borderRadius: '9999px',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}>
              <div style={{
                width: '8px',
                height: '8px',
                background: '#10b981',
                borderRadius: '9999px',
                animation: 'pulse 2s infinite'
              }}></div>
              <span style={{ fontSize: '0.875rem' }}>System Online</span>
            </div>
            <button style={{
              background: 'linear-gradient(135deg, #7c3aed 0%, #3b82f6 100%)',
              color: '#fff',
              padding: '0.75rem 1.5rem',
              borderRadius: '9999px',
              border: 'none',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.3s'
            }}>
              Connect Wallet
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main style={{
        position: 'relative',
        zIndex: 10,
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '4rem 2rem'
      }}>
        {/* Hero Section */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            background: 'rgba(168, 85, 247, 0.1)',
            backdropFilter: 'blur(10px)',
            padding: '0.5rem 1rem',
            borderRadius: '9999px',
            border: '1px solid rgba(168, 85, 247, 0.2)',
            marginBottom: '1.5rem'
          }}>
            <Sparkles style={{ width: '16px', height: '16px', color: '#c084fc' }} />
            <span style={{ fontSize: '0.875rem', color: '#c084fc' }}>Powered by Team</span>
          </div>
          <h2 style={{ fontSize: '4rem', fontWeight: 700, marginBottom: '1rem', lineHeight: 1.2 }}>
            Secure Your
          </h2>
          <h2 style={{
            fontSize: '4rem',
            fontWeight: 700,
            background: 'linear-gradient(135deg, #a78bfa 0%, #ec4899 50%, #60a5fa 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            marginBottom: '1.5rem'
          }}>
            Crypto Transactions
          </h2>
          <p style={{
            fontSize: '1.25rem',
            color: '#d1d5db',
            maxWidth: '800px',
            margin: '0 auto',
            lineHeight: 1.6
          }}>
            Advanced AI-powered fraud detection and real-time transaction monitoring for blockchain networks
          </p>
        </div>

        {/* Stats Bar */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '1.5rem',
          marginBottom: '4rem'
        }}>
          {[
            { label: 'Transactions Secured', value: '1.2M+', icon: Activity },
            { label: 'Fraud Prevented', value: '₹45Cr+', icon: Shield },
            { label: 'Detection Rate', value: '99.2%', icon: TrendingUp },
            { label: 'Active Users', value: '50K+', icon: Globe }
          ].map((stat, index) => (
            <div key={index} style={{
              background: 'rgba(0, 0, 0, 0.4)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(139, 92, 246, 0.3)',
              borderRadius: '1rem',
              padding: '1.5rem',
              transition: 'all 0.3s'
            }}>
              <stat.icon style={{ width: '32px', height: '32px', color: '#a78bfa', marginBottom: '0.5rem' }} />
              <p style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '0.25rem' }}>{stat.value}</p>
              <p style={{ fontSize: '0.875rem', color: '#a78bfa' }}>{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Main Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
          gap: '2rem',
          marginBottom: '4rem'
        }}>
          {/* Simulation Card */}
          <div
            onMouseEnter={() => setHoveredCard('simulation')}
            onMouseLeave={() => setHoveredCard(null)}
            onClick={() => handleNavigate('simulation')}
            style={{
              position: 'relative',
              background: 'rgba(0, 0, 0, 0.4)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(139, 92, 246, 0.3)',
              borderRadius: '1.5rem',
              padding: '2rem',
              overflow: 'hidden',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              transform: hoveredCard === 'simulation' ? 'scale(1.05)' : 'scale(1)'
            }}
          >
            <div style={{ position: 'relative', zIndex: 10 }}>
              <div style={{
                width: '80px',
                height: '80px',
                background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
                borderRadius: '1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1.5rem',
                transition: 'all 0.3s',
                transform: hoveredCard === 'simulation' ? 'scale(1.1) rotate(3deg)' : 'scale(1) rotate(0deg)'
              }}>
                <Wallet style={{ width: '40px', height: '40px', color: '#fff' }} />
              </div>

              <h3 style={{
                fontSize: '2rem',
                fontWeight: 700,
                marginBottom: '1rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                Simulation
                <ChevronRight style={{
                  width: '24px',
                  height: '24px',
                  transition: 'transform 0.3s',
                  transform: hoveredCard === 'simulation' ? 'translateX(8px)' : 'translateX(0)'
                }} />
              </h3>
              
              <p style={{
                color: '#d1d5db',
                fontSize: '1.125rem',
                marginBottom: '1.5rem',
                lineHeight: 1.6
              }}>
                Test crypto transactions in a safe environment with multi-currency support and real-time risk analysis
              </p>

              <div style={{ marginBottom: '1.5rem' }}>
                {[
                  'Multi-currency wallet (BTC, ETH, CHC)',
                  'Real-time fraud detection',
                  'QR code generation & scanning',
                  'Transaction history & analytics'
                ].map((feature, index) => (
                  <div key={index} style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    marginBottom: '0.75rem'
                  }}>
                    <div style={{
                      width: '20px',
                      height: '20px',
                      background: 'rgba(59, 130, 246, 0.2)',
                      borderRadius: '9999px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <div style={{
                        width: '8px',
                        height: '8px',
                        background: '#60a5fa',
                        borderRadius: '9999px'
                      }}></div>
                    </div>
                    <span style={{ color: '#d1d5db', fontSize: '0.875rem' }}>{feature}</span>
                  </div>
                ))}
              </div>

              <button style={{
                width: '100%',
                background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
                color: '#fff',
                fontWeight: 600,
                padding: '1rem',
                borderRadius: '0.75rem',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                transition: 'all 0.3s'
              }}>
                Launch Simulator
                <Zap style={{ width: '20px', height: '20px' }} />
              </button>
            </div>

            <div style={{
              position: 'absolute',
              top: 0,
              right: 0,
              width: '128px',
              height: '128px',
              background: 'radial-gradient(circle, rgba(59, 130, 246, 0.2) 0%, transparent 70%)',
              borderRadius: '9999px'
            }}></div>
          </div>

          {/* Analysis Card */}
          <div
            onMouseEnter={() => setHoveredCard('analysis')}
            onMouseLeave={() => setHoveredCard(null)}
            onClick={() => handleNavigate('analysis')}
            style={{
              position: 'relative',
              background: 'rgba(0, 0, 0, 0.4)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(139, 92, 246, 0.3)',
              borderRadius: '1.5rem',
              padding: '2rem',
              overflow: 'hidden',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              transform: hoveredCard === 'analysis' ? 'scale(1.05)' : 'scale(1)'
            }}
          >
            <div style={{ position: 'relative', zIndex: 10 }}>
              <div style={{
                width: '80px',
                height: '80px',
                background: 'linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)',
                borderRadius: '1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1.5rem',
                transition: 'all 0.3s',
                transform: hoveredCard === 'analysis' ? 'scale(1.1) rotate(3deg)' : 'scale(1) rotate(0deg)'
              }}>
                <BarChart3 style={{ width: '40px', height: '40px', color: '#fff' }} />
              </div>

              <h3 style={{
                fontSize: '2rem',
                fontWeight: 700,
                marginBottom: '1rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                Analysis
                <ChevronRight style={{
                  width: '24px',
                  height: '24px',
                  transition: 'transform 0.3s',
                  transform: hoveredCard === 'analysis' ? 'translateX(8px)' : 'translateX(0)'
                }} />
              </h3>
              
              <p style={{
                color: '#d1d5db',
                fontSize: '1.125rem',
                marginBottom: '1.5rem',
                lineHeight: 1.6
              }}>
                Monitor blockchain transactions with advanced ML-powered fraud detection and comprehensive analytics
              </p>

              <div style={{ marginBottom: '1.5rem' }}>
                {[
                  'Real-time transaction monitoring',
                  'ML-based risk assessment',
                  'Fraud alert notifications',
                  'Comprehensive analytics dashboard'
                ].map((feature, index) => (
                  <div key={index} style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    marginBottom: '0.75rem'
                  }}>
                    <div style={{
                      width: '20px',
                      height: '20px',
                      background: 'rgba(168, 85, 247, 0.2)',
                      borderRadius: '9999px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <div style={{
                        width: '8px',
                        height: '8px',
                        background: '#c084fc',
                        borderRadius: '9999px'
                      }}></div>
                    </div>
                    <span style={{ color: '#d1d5db', fontSize: '0.875rem' }}>{feature}</span>
                  </div>
                ))}
              </div>

              <button style={{
                width: '100%',
                background: 'linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)',
                color: '#fff',
                fontWeight: 600,
                padding: '1rem',
                borderRadius: '0.75rem',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                transition: 'all 0.3s'
              }}>
                Open Dashboard
                <Lock style={{ width: '20px', height: '20px' }} />
              </button>
            </div>

            <div style={{
              position: 'absolute',
              top: 0,
              right: 0,
              width: '128px',
              height: '128px',
              background: 'radial-gradient(circle, rgba(236, 72, 153, 0.2) 0%, transparent 70%)',
              borderRadius: '9999px'
            }}></div>
          </div>
        </div>

        {/* Features Section */}
        <div style={{
          background: 'rgba(0, 0, 0, 0.4)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(139, 92, 246, 0.3)',
          borderRadius: '1.5rem',
          padding: '2rem'
        }}>
          <h3 style={{
            fontSize: '2rem',
            fontWeight: 700,
            textAlign: 'center',
            marginBottom: '2rem'
          }}>
            Why Choose ChainGuardian?
          </h3>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '2rem'
          }}>
            {[
              {
                icon: Shield,
                title: 'Military-Grade Security',
                description: 'Advanced encryption and ML models protect every transaction'
              },
              {
                icon: Zap,
                title: 'Lightning Fast',
                description: 'Real-time analysis with sub-second response times'
              },
              {
                icon: Globe,
                title: 'Multi-Chain Support',
                description: 'Works across multiple blockchain networks seamlessly'
              }
            ].map((feature, index) => (
              <div key={index} style={{ textAlign: 'center' }}>
                <div style={{
                  width: '64px',
                  height: '64px',
                  background: 'rgba(168, 85, 247, 0.2)',
                  borderRadius: '1rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1rem'
                }}>
                  <feature.icon style={{ width: '32px', height: '32px', color: '#a78bfa' }} />
                </div>
                <h4 style={{
                  fontSize: '1.125rem',
                  fontWeight: 600,
                  marginBottom: '0.5rem'
                }}>
                  {feature.title}
                </h4>
                <p style={{
                  color: '#9ca3af',
                  fontSize: '0.875rem',
                  lineHeight: 1.5
                }}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer style={{
        position: 'relative',
        zIndex: 10,
        borderTop: '1px solid rgba(139, 92, 246, 0.3)',
        backdropFilter: 'blur(10px)',
        marginTop: '3rem'
      }}>
        <div style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '2rem',
          textAlign: 'center',
          color: '#9ca3af',
          fontSize: '0.875rem'
        }}>
          <p style={{ marginBottom: '0.5rem' }}>© 2025-2026 ChainGuardian AI. Powered by Team.</p>
          <p>🔒 Your transactions are secured with enterprise-grade encryption</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingDashboard;