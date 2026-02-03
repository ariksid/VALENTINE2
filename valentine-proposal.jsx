import React, { useState, useEffect } from 'react';

export default function ValentineProposal() {
  const [showIntro, setShowIntro] = useState(true);
  const [answer, setAnswer] = useState(null);
  const [particles, setParticles] = useState([]);

  const flowers = ['🌸', '🌺', '🌹', '🌷', '🌻', '💐', '🌼', '💕', '💖', '✨'];
  const poops = ['💩'];

  useEffect(() => {
    // Auto-hide intro after animation completes
    const timer = setTimeout(() => {
      setShowIntro(false);
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (answer === 'yes') {
      // Create falling flowers
      const interval = setInterval(() => {
        const newFlower = {
          id: Date.now() + Math.random(),
          emoji: flowers[Math.floor(Math.random() * flowers.length)],
          left: Math.random() * 100,
          delay: Math.random() * 2,
          duration: 3 + Math.random() * 2
        };
        setParticles(prev => [...prev, newFlower]);
      }, 200);

      setTimeout(() => clearInterval(interval), 5000);
      return () => clearInterval(interval);
    } else if (answer === 'no') {
      // Create flying poop
      const interval = setInterval(() => {
        const newPoop = {
          id: Date.now() + Math.random(),
          emoji: poops[0],
          left: Math.random() * 100,
          angle: -30 + Math.random() * 60,
          duration: 1 + Math.random()
        };
        setParticles(prev => [...prev, newPoop]);
      }, 150);

      setTimeout(() => clearInterval(interval), 3000);
      return () => clearInterval(interval);
    }
  }, [answer]);

  useEffect(() => {
    const cleanup = setInterval(() => {
      setParticles(prev => prev.slice(-50));
    }, 100);
    return () => clearInterval(cleanup);
  }, []);

  return (
    <div style={{
      minHeight: '100vh',
      background: answer === 'yes' 
        ? 'linear-gradient(135deg, #ffeef8 0%, #ffe5f1 25%, #ffd6e8 50%, #ffb7d5 75%, #ff9cc5 100%)'
        : answer === 'no'
        ? 'linear-gradient(135deg, #4a3f35 0%, #6b5d52 50%, #8b7d6b 100%)'
        : 'radial-gradient(circle at 20% 50%, #ff9a9e 0%, transparent 50%), radial-gradient(circle at 80% 80%, #fecfef 0%, transparent 50%), radial-gradient(circle at 50% 20%, #ffeef8 0%, transparent 50%), linear-gradient(135deg, #ffd1dc 0%, #ffb6c8 50%, #ff9eaf 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden',
      fontFamily: "'Playfair Display', 'Georgia', serif",
      transition: 'background 0.8s ease'
    }}>
      {/* Animated background elements */}
      {!answer && (
        <>
          {/* Sparkle particles */}
          {[...Array(30)].map((_, i) => (
            <div key={`sparkle-${i}`} style={{
              position: 'absolute',
              width: '3px',
              height: '3px',
              background: 'white',
              borderRadius: '50%',
              opacity: 0.6,
              animation: `twinkle ${2 + Math.random() * 3}s infinite ease-in-out`,
              animationDelay: `${Math.random() * 2}s`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              boxShadow: '0 0 10px rgba(255, 255, 255, 0.8)'
            }} />
          ))}
          
          {/* Floating hearts */}
          {[...Array(15)].map((_, i) => (
            <div key={`heart-${i}`} style={{
              position: 'absolute',
              fontSize: `${1.5 + Math.random()}rem`,
              opacity: 0.15,
              animation: `float ${15 + i * 0.8}s infinite ease-in-out`,
              animationDelay: `${i * 0.5}s`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              filter: 'blur(1px)'
            }}>
              {['❤️', '💕', '💖', '💗', '💓'][Math.floor(Math.random() * 5)]}
            </div>
          ))}
          
          {/* Rose petals floating */}
          {[...Array(10)].map((_, i) => (
            <div key={`petal-${i}`} style={{
              position: 'absolute',
              fontSize: '1.5rem',
              opacity: 0.2,
              animation: `drift ${20 + i * 2}s infinite ease-in-out`,
              animationDelay: `${i * 1}s`,
              left: `${Math.random() * 100}%`,
              top: `${-20 + Math.random() * 120}%`,
            }}>
              🌸
            </div>
          ))}
        </>
      )}

      {/* Particles */}
      {particles.map(particle => (
        answer === 'yes' ? (
          <div
            key={particle.id}
            style={{
              position: 'absolute',
              left: `${particle.left}%`,
              top: '-50px',
              fontSize: '2.5rem',
              animation: `fall ${particle.duration}s linear`,
              animationDelay: `${particle.delay}s`,
              pointerEvents: 'none',
              filter: 'drop-shadow(0 2px 4px rgba(255,182,193,0.5))'
            }}
          >
            {particle.emoji}
          </div>
        ) : (
          <div
            key={particle.id}
            style={{
              position: 'absolute',
              left: `${particle.left}%`,
              bottom: '-50px',
              fontSize: '3rem',
              animation: `throw ${particle.duration}s ease-out`,
              transform: `rotate(${particle.angle}deg)`,
              pointerEvents: 'none'
            }}
          >
            {particle.emoji}
          </div>
        )
      ))}

      {/* Boy giving flowers intro animation */}
      {showIntro && (
        <div style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #ffd1dc 0%, #ffb6c8 50%, #ff9eaf 100%)',
          zIndex: 100,
          animation: 'fadeOut 0.8s ease-in-out 3.2s forwards'
        }}>
          <div style={{
            textAlign: 'center',
            animation: 'scaleIn 0.6s ease-out'
          }}>
            {/* Boy character */}
            <div style={{
              fontSize: '8rem',
              animation: 'boyWalk 2s ease-in-out',
              marginBottom: '1rem'
            }}>
              🧑
            </div>
            
            {/* Flowers extending */}
            <div style={{
              fontSize: '6rem',
              animation: 'flowersExtend 1.5s ease-out 1s forwards',
              transform: 'scale(0)',
              marginTop: '-3rem',
              filter: 'drop-shadow(0 10px 20px rgba(255, 107, 157, 0.4))'
            }}>
              💐
            </div>
            
            {/* Hearts floating around */}
            {[...Array(8)].map((_, i) => (
              <div key={i} style={{
                position: 'absolute',
                fontSize: '2rem',
                animation: `heartFloat ${1 + Math.random()}s ease-out ${2 + i * 0.1}s forwards`,
                left: '50%',
                top: '50%',
                opacity: 0,
                transform: `rotate(${i * 45}deg)`
              }}>
                💕
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main content */}
      <div style={{
        textAlign: 'center',
        background: 'rgba(255, 255, 255, 0.98)',
        padding: '3.5rem 4.5rem',
        borderRadius: '40px',
        boxShadow: '0 25px 70px rgba(255, 105, 180, 0.35), 0 10px 30px rgba(255, 182, 193, 0.2)',
        backdropFilter: 'blur(20px)',
        border: '4px solid rgba(255, 182, 193, 0.6)',
        maxWidth: '650px',
        position: 'relative',
        zIndex: 10,
        animation: answer ? 'bounce 0.6s ease-out' : showIntro ? 'none' : 'slideInUp 0.8s ease-out',
        opacity: showIntro ? 0 : 1
      }}>
        {!answer ? (
          <>
            <div style={{
              fontSize: '4.5rem',
              marginBottom: '1.5rem',
              animation: 'pulse 2s infinite',
              filter: 'drop-shadow(0 5px 15px rgba(233, 30, 99, 0.3))'
            }}>
              💝
            </div>
            <h1 style={{
              fontSize: '2.8rem',
              color: '#d81b60',
              marginBottom: '2.5rem',
              fontWeight: 'bold',
              textShadow: '3px 3px 6px rgba(233, 30, 99, 0.2)',
              lineHeight: '1.4',
              letterSpacing: '0.5px'
            }}>
              Nafisa, can you be my Valentine?
            </h1>
            <div style={{
              display: 'flex',
              gap: '2rem',
              justifyContent: 'center',
              flexWrap: 'wrap'
            }}>
              <button
                onClick={() => setAnswer('yes')}
                style={{
                  padding: '1rem 3rem',
                  fontSize: '1.5rem',
                  fontWeight: 'bold',
                  border: 'none',
                  borderRadius: '50px',
                  background: 'linear-gradient(135deg, #ff6b9d 0%, #c44569 100%)',
                  color: 'white',
                  cursor: 'pointer',
                  boxShadow: '0 10px 30px rgba(255, 107, 157, 0.4)',
                  transition: 'all 0.3s ease',
                  fontFamily: 'inherit'
                }}
                onMouseEnter={e => {
                  e.target.style.transform = 'scale(1.1) translateY(-5px)';
                  e.target.style.boxShadow = '0 15px 40px rgba(255, 107, 157, 0.6)';
                }}
                onMouseLeave={e => {
                  e.target.style.transform = 'scale(1) translateY(0)';
                  e.target.style.boxShadow = '0 10px 30px rgba(255, 107, 157, 0.4)';
                }}
              >
                Yes! 💕
              </button>
              <button
                onClick={() => setAnswer('no')}
                style={{
                  padding: '1rem 3rem',
                  fontSize: '1.5rem',
                  fontWeight: 'bold',
                  border: '3px solid #6b5d52',
                  borderRadius: '50px',
                  background: 'white',
                  color: '#6b5d52',
                  cursor: 'pointer',
                  boxShadow: '0 10px 30px rgba(107, 93, 82, 0.2)',
                  transition: 'all 0.3s ease',
                  fontFamily: 'inherit'
                }}
                onMouseEnter={e => {
                  e.target.style.transform = 'scale(1.1) translateY(-5px)';
                  e.target.style.background = '#6b5d52';
                  e.target.style.color = 'white';
                }}
                onMouseLeave={e => {
                  e.target.style.transform = 'scale(1) translateY(0)';
                  e.target.style.background = 'white';
                  e.target.style.color = '#6b5d52';
                }}
              >
                No 💔
              </button>
            </div>
          </>
        ) : answer === 'yes' ? (
          <>
            <div style={{
              fontSize: '5rem',
              marginBottom: '1rem',
              animation: 'heartbeat 1.5s infinite'
            }}>
              🎉💖🎊
            </div>
            <h2 style={{
              fontSize: '3rem',
              color: '#e91e63',
              marginBottom: '1rem',
              fontWeight: 'bold',
              animation: 'rainbow 3s infinite'
            }}>
              Yay! Best Valentine Ever!
            </h2>
            <p style={{
              fontSize: '1.3rem',
              color: '#c44569',
              marginBottom: '2rem'
            }}>
              You just made my heart bloom! 🌸
            </p>
            <button
              onClick={() => {
                setAnswer(null);
                setParticles([]);
              }}
              style={{
                padding: '0.8rem 2rem',
                fontSize: '1.2rem',
                border: 'none',
                borderRadius: '50px',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                cursor: 'pointer',
                fontFamily: 'inherit',
                boxShadow: '0 5px 15px rgba(102, 126, 234, 0.4)'
              }}
            >
              Ask Again 💫
            </button>
          </>
        ) : (
          <>
            <div style={{
              fontSize: '5rem',
              marginBottom: '1rem'
            }}>
              😢💩😭
            </div>
            <h2 style={{
              fontSize: '2.5rem',
              color: '#6b5d52',
              marginBottom: '1rem',
              fontWeight: 'bold'
            }}>
              Oh no! That's crappy!
            </h2>
            <p style={{
              fontSize: '1.3rem',
              color: '#8b7d6b',
              marginBottom: '2rem'
            }}>
              My heart is broken... but I understand 💔
            </p>
            <button
              onClick={() => {
                setAnswer(null);
                setParticles([]);
              }}
              style={{
                padding: '0.8rem 2rem',
                fontSize: '1.2rem',
                border: 'none',
                borderRadius: '50px',
                background: '#6b5d52',
                color: 'white',
                cursor: 'pointer',
                fontFamily: 'inherit'
              }}
            >
              Try Again? 🥺
            </button>
          </>
        )}
      </div>

      <style>{`
        @keyframes fall {
          to {
            transform: translateY(100vh) rotate(360deg);
          }
        }

        @keyframes throw {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(-120vh) rotate(720deg);
            opacity: 0;
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-30px) rotate(10deg);
          }
        }

        @keyframes drift {
          0%, 100% {
            transform: translateX(0) translateY(0) rotate(0deg);
            opacity: 0.2;
          }
          25% {
            opacity: 0.4;
          }
          50% {
            transform: translateX(100px) translateY(-50px) rotate(180deg);
            opacity: 0.3;
          }
          75% {
            opacity: 0.4;
          }
        }

        @keyframes twinkle {
          0%, 100% {
            opacity: 0.3;
            transform: scale(1);
          }
          50% {
            opacity: 1;
            transform: scale(1.5);
          }
        }

        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.15);
          }
        }

        @keyframes bounce {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }

        @keyframes heartbeat {
          0%, 100% {
            transform: scale(1);
          }
          25% {
            transform: scale(1.2);
          }
          50% {
            transform: scale(1);
          }
          75% {
            transform: scale(1.15);
          }
        }

        @keyframes rainbow {
          0% { color: #ff6b9d; }
          33% { color: #c44569; }
          66% { color: #e91e63; }
          100% { color: #ff6b9d; }
        }

        @keyframes boyWalk {
          0% {
            transform: translateX(-200px) scale(0.5);
            opacity: 0;
          }
          50% {
            transform: translateX(0) scale(1);
            opacity: 1;
          }
          100% {
            transform: translateX(0) scale(1);
            opacity: 1;
          }
        }

        @keyframes flowersExtend {
          0% {
            transform: scale(0) translateY(0);
            opacity: 0;
          }
          50% {
            transform: scale(1.2) translateY(-20px);
            opacity: 1;
          }
          100% {
            transform: scale(1) translateY(-10px);
            opacity: 1;
          }
        }

        @keyframes heartFloat {
          0% {
            transform: translate(-50%, -50%) scale(0);
            opacity: 0;
          }
          50% {
            opacity: 1;
          }
          100% {
            transform: translate(calc(-50% + 150px), calc(-50% - 150px)) scale(1.5);
            opacity: 0;
          }
        }

        @keyframes fadeOut {
          0% {
            opacity: 1;
          }
          100% {
            opacity: 0;
            visibility: hidden;
          }
        }

        @keyframes scaleIn {
          0% {
            transform: scale(0.5);
            opacity: 0;
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }

        @keyframes slideInUp {
          0% {
            transform: translateY(50px);
            opacity: 0;
          }
          100% {
            transform: translateY(0);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}
