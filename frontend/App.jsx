import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';

const App = () => {
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async () => {
    if (!inputMessage.trim() || loading) return;

    const userMessage = inputMessage.trim();
    setInputMessage('');
    setMessages(prev => [...prev, { 
      type: 'user', 
      content: userMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }]);
    setLoading(true);

    try {
      const response = await axios.post('http://localhost:8000/chat', {
        message: userMessage,
        user_id: 'user123'
      });

      const botResponse = response.data;
      setMessages(prev => [...prev, { 
        type: 'bot', 
        content: botResponse.response,
        schemes: botResponse.relevant_schemes,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    } catch (error) {
      console.error('Error:', error);
      setMessages(prev => [...prev, { 
        type: 'bot', 
        content: 'Sorry, I encountered an error. Please try again.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

const quickActions = [
    { text: 'Agriculture schemes', emoji: '🌾' },
    { text: 'Healthcare benefits', emoji: '🏥' },
    { text: 'Education support', emoji: '🎓' },
    { text: 'Housing programs', emoji: '🏠' },
    { text: 'Employment opportunities', emoji: '💼' },
    { text: 'Startup funding', emoji: '🚀' }
];
  return (
    <div style={{
      height: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '20px',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '400px',
        height: '90vh',
        background: 'white',
        borderRadius: '20px',
        overflow: 'hidden',
        boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
        display: 'flex',
        flexDirection: 'column'
      }}>
        {/* Chat Header */}
        <div style={{
          background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
          color: 'white',
          padding: '20px',
          textAlign: 'center',
          position: 'relative'
        }}>
          <div style={{
            position: 'absolute',
            left: '20px',
            top: '50%',
            transform: 'translateY(-50%)',
            fontSize: '20px'
          }}>
            ←
          </div>
          <div>
            <div style={{
              width: '50px',
              height: '50px',
              background: 'rgba(255,255,255,0.2)',
              borderRadius: '50%',
              margin: '0 auto 10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '20px'
            }}>
              🇮🇳
            </div>
            <h1 style={{ 
              margin: '0 0 5px 0', 
              fontSize: '18px',
              fontWeight: '600'
            }}>
              Scheme Assistant
            </h1>
            <p style={{ 
              margin: 0, 
              fontSize: '14px',
              opacity: 0.9
            }}>
              Online
            </p>
          </div>
        </div>

        {/* Messages Area */}
        <div style={{
          flex: 1,
          padding: '20px',
          overflowY: 'auto',
          background: '#f8fafc'
        }}>
          {messages.length === 0 && (
            <div style={{ 
              textAlign: 'center', 
              color: '#666', 
              marginTop: '50px',
              padding: '0 20px'
            }}>
              <div style={{ 
                fontSize: '48px', 
                marginBottom: '20px',
                opacity: 0.7
              }}>
                🤖
              </div>
              <h2 style={{ 
                fontSize: '20px', 
                marginBottom: '10px',
                color: '#333',
                fontWeight: '600'
              }}>
                Government Scheme Assistant
              </h2>
              <p style={{ 
                fontSize: '14px',
                lineHeight: '1.5',
                marginBottom: '30px'
              }}>
                Ask me about government schemes and I will help you find the right ones!
              </p>
              
              <div style={{ marginTop: '20px' }}>
                <p style={{ 
                  fontSize: '14px',
                  color: '#666',
                  marginBottom: '15px'
                }}>
                  Try asking about:
                </p>
                <div style={{ 
                  display: 'flex', 
                  flexDirection: 'column',
                  gap: '10px',
                  alignItems: 'center'
                }}>
                  {quickActions.map((action, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setInputMessage(action.text);
                        setTimeout(() => sendMessage(), 100);
                      }}
                      style={{
                        width: '100%',
                        maxWidth: '250px',
                        padding: '12px 16px',
                        background: 'white',
                        border: '1px solid #e5e7eb',
                        borderRadius: '12px',
                        cursor: 'pointer',
                        fontSize: '14px',
                        textAlign: 'left',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        transition: 'all 0.2s'
                      }}
                      onMouseOver={(e) => {
                        e.target.style.background = '#4f46e5';
                        e.target.style.color = 'white';
                        e.target.style.borderColor = '#4f46e5';
                        e.target.style.transform = 'translateY(-2px)';
                      }}
                      onMouseOut={(e) => {
                        e.target.style.background = 'white';
                        e.target.style.color = 'inherit';
                        e.target.style.borderColor = '#e5e7eb';
                        e.target.style.transform = 'translateY(0)';
                      }}
                    >
                      <span style={{ fontSize: '16px' }}>{action.emoji}</span>
                      {action.text}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
          
          {messages.map((message, index) => (
            <div key={index} style={{
              display: 'flex',
              justifyContent: message.type === 'user' ? 'flex-end' : 'flex-start',
              marginBottom: '15px'
            }}>
              <div style={{
                maxWidth: '80%',
                position: 'relative'
              }}>
                <div style={{
                  background: message.type === 'user' ? '#4f46e5' : 'white',
                  color: message.type === 'user' ? 'white' : '#333',
                  padding: '12px 16px',
                  borderRadius: '18px',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                  border: message.type === 'bot' ? '1px solid #e5e7eb' : 'none',
                  fontSize: '14px',
                  lineHeight: '1.4'
                }}>
                  {message.content}
                  
                  {message.schemes && message.schemes.length > 0 && (
                    <div style={{ marginTop: '12px' }}>
                      {message.schemes.map((scheme, idx) => (
                        <div key={idx} style={{
                          background: message.type === 'user' ? 'rgba(255,255,255,0.1)' : '#f8fafc',
                          padding: '12px',
                          borderRadius: '12px',
                          marginTop: '8px',
                          border: message.type === 'user' ? '1px solid rgba(255,255,255,0.2)' : '1px solid #e5e7eb'
                        }}>
                          <strong style={{ 
                            color: message.type === 'user' ? 'white' : '#4f46e5',
                            fontSize: '14px'
                          }}>
                            {scheme.name}
                          </strong>
                          <div style={{ 
                            fontSize: '13px', 
                            marginTop: '6px',
                            opacity: message.type === 'user' ? 0.9 : 0.8
                          }}>
                            <div style={{ marginBottom: '4px' }}>
                              <strong>Benefits:</strong> {scheme.benefits}
                            </div>
                            <a 
                              href={scheme.website} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              style={{ 
                                color: message.type === 'user' ? 'white' : '#4f46e5',
                                textDecoration: 'none',
                                fontWeight: '500',
                                display: 'inline-block',
                                marginTop: '6px',
                                fontSize: '12px'
                              }}
                            >
                              Learn more →
                            </a>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <div style={{
                  fontSize: '11px',
                  color: '#999',
                  marginTop: '4px',
                  textAlign: message.type === 'user' ? 'right' : 'left',
                  padding: '0 8px'
                }}>
                  {message.timestamp}
                </div>
              </div>
            </div>
          ))}
          
          {loading && (
            <div style={{
              display: 'flex',
              justifyContent: 'flex-start',
              marginBottom: '15px'
            }}>
              <div style={{
                background: 'white',
                color: '#333',
                padding: '12px 16px',
                borderRadius: '18px',
                border: '1px solid #e5e7eb',
                fontSize: '14px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <div style={{
                  width: '16px',
                  height: '16px',
                  border: '2px solid #e5e7eb',
                  borderTop: '2px solid #4f46e5',
                  borderRadius: '50%',
                  animation: 'spin 1s linear infinite'
                }}></div>
                <span>Finding relevant schemes...</span>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div style={{
          padding: '16px 20px',
          background: 'white',
          borderTop: '1px solid #e5e7eb'
        }}>
          <div style={{
            display: 'flex',
            gap: '10px',
            alignItems: 'flex-end',
            background: '#f8fafc',
            borderRadius: '25px',
            padding: '8px 8px 8px 20px',
            border: '1px solid #e5e7eb'
          }}>
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Enter your message"
              disabled={loading}
              style={{
                flex: 1,
                border: 'none',
                background: 'transparent',
                fontSize: '14px',
                outline: 'none',
                padding: '8px 0'
              }}
            />
            <button 
              onClick={sendMessage} 
              disabled={!inputMessage.trim() || loading}
              style={{
                width: '40px',
                height: '40px',
                background: inputMessage.trim() ? '#4f46e5' : '#e5e7eb',
                color: 'white',
                border: 'none',
                borderRadius: '50%',
                cursor: inputMessage.trim() ? 'pointer' : 'not-allowed',
                fontSize: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s'
              }}
            >
              ↑
            </button>
          </div>
        </div>

        <style>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          
          div::-webkit-scrollbar {
            width: 4px;
          }
          
          div::-webkit-scrollbar-track {
            background: #f1f1f1;
          }
          
          div::-webkit-scrollbar-thumb {
            background: #c1c1c1;
            border-radius: 2px;
          }
          
          div::-webkit-scrollbar-thumb:hover {
            background: #a1a1a1;
          }
        `}</style>
      </div>
    </div>
  );
};

export default App;