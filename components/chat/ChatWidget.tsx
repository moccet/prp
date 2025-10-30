'use client';

import { useState, useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { X, Send, Minimize2 } from 'lucide-react';
import { AssistantClient } from '../../src/lib/chatbot/assistant-client';
import { ChatMessage, ChatAction } from '../../src/lib/chatbot/types';
import ChatBubble from './ChatBubble';
import ChatInput from './ChatInput';
import QuickActions from './QuickActions';

export default function ChatWidget() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [showWelcomePopup, setShowWelcomePopup] = useState(false);
  const [hasShownWelcome, setHasShownWelcome] = useState(false);
  const [isHoveringWelcome, setIsHoveringWelcome] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [suggestedActions, setSuggestedActions] = useState<ChatAction[]>([]);
  const [showPrivacyNotice, setShowPrivacyNotice] = useState(true);
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1000);
  const [windowHeight, setWindowHeight] = useState(typeof window !== 'undefined' ? window.innerHeight : 800);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const assistantClient = useRef<AssistantClient | null>(null);
  const hasInitialized = useRef(false);

  // Lock body scroll when chat is open on mobile
  useEffect(() => {
    if (isOpen && windowWidth < 450) {
      // Save current scroll position
      const scrollY = window.scrollY;
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = '100%';
      document.body.style.overflow = 'hidden';
      
      // Prevent zooming on input focus
      let viewport = document.querySelector('meta[name=viewport]');
      const originalContent = viewport?.getAttribute('content');
      if (viewport) {
        viewport.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no');
      }
      
      return () => {
        // Restore scroll position when closing
        const scrollY = document.body.style.top;
        document.body.style.position = '';
        document.body.style.top = '';
        document.body.style.width = '';
        document.body.style.overflow = '';
        window.scrollTo(0, parseInt(scrollY || '0') * -1);
        
        // Restore original viewport settings
        if (viewport && originalContent) {
          viewport.setAttribute('content', originalContent);
        }
      };
    }
  }, [isOpen, windowWidth]);

  useEffect(() => {
    // Initialize only once
    if (hasInitialized.current) return;
    hasInitialized.current = true;
    
    // Initialize assistant client
    assistantClient.current = new AssistantClient();
    
    // Add initial welcome message
    setMessages([
      {
        id: 'welcome',
        role: 'assistant',
        content: "Hi! I'm The Wellness AI Assistant. I can help you learn about our treatments, services, and answer any questions you have. How can I assist you today?",
        timestamp: new Date(),
      }
    ]);
  }, []); // Empty dependency array ensures this runs only once

  useEffect(() => {
    // Show welcome popup after 5 seconds when page fully loads
    const handlePageLoad = () => {
      const timer = setTimeout(() => {
        if (!hasShownWelcome) {
          setShowWelcomePopup(true);
          setHasShownWelcome(true);
        }
      }, 5000);
      
      return timer;
    };
    
    let timer: NodeJS.Timeout;
    if (document.readyState === 'complete') {
      timer = handlePageLoad();
    } else {
      window.addEventListener('load', () => {
        timer = handlePageLoad();
      });
    }

    return () => clearTimeout(timer);
  }, [hasShownWelcome]);

  useEffect(() => {
    // Scroll to bottom when messages change
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    // Handle window resize with better mobile support
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
      // Use visualViewport if available (better for mobile browsers)
      const height = window.visualViewport?.height || window.innerHeight;
      setWindowHeight(height);
    };
    
    // Initial setup
    handleResize();
    
    // Listen to resize events
    window.addEventListener('resize', handleResize);
    
    // Listen to viewport changes on mobile
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', handleResize);
      window.visualViewport.addEventListener('scroll', handleResize);
    }
    
    return () => {
      window.removeEventListener('resize', handleResize);
      if (window.visualViewport) {
        window.visualViewport.removeEventListener('resize', handleResize);
        window.visualViewport.removeEventListener('scroll', handleResize);
      }
    };
  }, []);

  const handleSendMessage = async (message: string) => {
    if (!message.trim() || !assistantClient.current) return;

    // Add user message
    const userMessage: ChatMessage = {
      id: `user_${Date.now()}`,
      role: 'user',
      content: message,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);
    setSuggestedActions([]);

    try {
      // Send message to API
      const response = await assistantClient.current.sendMessage(message);
      
      // Add assistant response
      const assistantMessage: ChatMessage = {
        id: `assistant_${Date.now()}`,
        role: 'assistant',
        content: response.content,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, assistantMessage]);
      
      // Set suggested actions if any
      if (response.suggestedActions) {
        setSuggestedActions(response.suggestedActions);
      }
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage: ChatMessage = {
        id: `error_${Date.now()}`,
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again.',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleActionClick = (action: ChatAction) => {
    console.log('Action clicked:', action);
    
    if (action.type === 'call' && action.value === 'whatsapp') {
      // Open WhatsApp with pre-filled message based on context
      const baseUrl = 'https://api.whatsapp.com/send/?phone=%2B447961280835';
      let message = 'Hi%2C+I+would+like+to+know+more+about+your+services';
      
      // If action has metadata with service info, include it
      if (action.metadata?.service) {
        message = `Hi%2C+I+would+like+to+know+more+about+${encodeURIComponent(action.metadata.service)}`;
      }
      
      window.open(`${baseUrl}&text=${message}&type=phone_number&app_absent=0`, '_blank');
    } else if (action.type === 'quick-reply') {
      // Send the value as a message
      handleSendMessage(action.value);
    } else if (action.type === 'link') {
      window.location.href = action.value;
    } else if (action.type === 'booking') {
      // Handle booking panel opening
      if (action.metadata?.serviceId) {
        // Open booking side panel for specific service
        const bookingEvent = new CustomEvent('openBookingPanel', {
          detail: { serviceId: action.metadata.serviceId }
        });
        window.dispatchEvent(bookingEvent);
        setIsOpen(false); // Close chat widget
      } else {
        window.location.href = action.value;
      }
    } else if (action.type === 'service') {
      // Navigate to service page
      window.location.href = action.value;
      setIsOpen(false); // Close chat widget
    }
  };

  // Don't render the widget on the /ai-doctor route or affiliate dashboard
  if (pathname === '/ai-doctor' || pathname === '/affiliate/dashboard') {
    return null;
  }

  return (
    <>
      <style jsx>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
      <style jsx global>{`
        .whatsapp-welcome-button {
          -webkit-tap-highlight-color: transparent;
          touch-action: manipulation;
        }
        
        /* Desktop hover state */
        @media (hover: hover) and (pointer: fine) {
          .whatsapp-welcome-button:hover {
            background-color: white !important;
            color: black !important;
            box-shadow: 0 10px 25px rgba(0,0,0,0.1);
          }
        }
        
        /* Mobile/tablet active state */
        .whatsapp-welcome-button:active {
          background-color: white !important;
          color: black !important;
          transform: scale(0.98);
        }
        
        /* Disable hover effects on touch devices */
        @media (hover: none) and (pointer: coarse) {
          .whatsapp-welcome-button:hover {
            background-color: #1f2937dd !important;
            color: white !important;
          }
        }
        
        /* Mobile chat widget height fixes */
        @supports not (height: 100dvh) {
          .mobile-chat-widget {
            height: 100vh !important;
            height: -webkit-fill-available !important;
          }
        }
        
        /* iOS specific fixes */
        @supports (-webkit-touch-callout: none) {
          .mobile-chat-widget {
            height: -webkit-fill-available !important;
          }
        }
        
        /* Prevent horizontal overflow on mobile */
        .mobile-chat-widget {
          max-width: 100vw !important;
          overflow-x: hidden !important;
        }
        
        /* Fix input zoom issue on iOS */
        @media screen and (max-width: 450px) {
          input[type="text"],
          input[type="email"],
          input[type="tel"],
          textarea {
            font-size: 16px !important; /* Prevents iOS zoom */
            -webkit-text-size-adjust: 100%;
          }
          
          /* Ensure chat doesn't get cut off */
          .mobile-chat-widget {
            left: 0 !important;
            right: 0 !important;
            width: 100vw !important;
            transform: none !important;
          }
        }
        
        /* Animation keyframes */
        @keyframes wellnessBubbleIn {
          0% {
            opacity: 0;
            transform: scale(0.8) translateY(10px);
          }
          100% {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
        
        @keyframes whatsappSlideDown {
          0% {
            opacity: 0;
            transform: translateY(-10px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes arrowDown {
          0% {
            transform: translateY(-5px);
          }
          100% {
            transform: translateY(0);
          }
        }
        
        @keyframes typing {
          0%, 60%, 100% {
            opacity: 0.3;
          }
          30% {
            opacity: 1;
          }
        }
      `}</style>
      {/* Chat Button - Hidden on mobile when welcome popup is shown */}
      {(!showWelcomePopup || windowWidth >= 450 || isOpen) && (
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="fixed bg-white rounded-full shadow-lg transition-all duration-300 hover:scale-110 z-50 flex items-center justify-center cursor-pointer"
          style={{ 
            width: '52px', 
            height: '52px',
            bottom: '24px',
            right: '24px',
            zIndex: windowWidth < 450 ? 10000 : 9998
          }}
          aria-label={isOpen ? "Close AI chat" : "Open AI chat"}
        >
        {!isOpen ? (
          <img 
            src="/finAI.png" 
            alt="Chat with us"
            style={{ width: '34px', height: '34px' }}
            className="object-contain"
          />
        ) : (
          <div className="animate-[arrowDown_0.3s_ease-out]">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="6,9 12,15 18,9"></polyline>
            </svg>
          </div>
        )}
        </button>
      )}

      {/* Welcome Popup */}
      {showWelcomePopup && !isOpen && (
        <div 
          className="fixed" 
          style={{ 
            zIndex: windowWidth < 450 ? 10000 : 9998,
            ...(windowWidth < 450 ? {
              // Mobile styles
              bottom: '20px',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '90vw',
              maxWidth: 'none'
            } : {
              // Desktop styles
              bottom: '85px',
              right: '24px',
              maxWidth: '416px'
            })
          }}
        >
          {/* AI Message Bubble */}
          <div 
            className="relative text-white rounded-3xl shadow-lg border border-gray-700 animate-[wellnessBubbleIn_0.6s_ease-out]" 
            style={{ 
              backgroundColor: '#111111', 
              padding: '18px 24px', 
              marginBottom: windowWidth < 450 ? '0' : '8px', 
              cursor: 'pointer' 
            }}
            onClick={() => {
              if (windowWidth < 450) {
                setShowWelcomePopup(false);
                setIsOpen(true);
              }
            }}
            onMouseEnter={() => windowWidth >= 450 && setIsHoveringWelcome(true)}
            onMouseLeave={() => windowWidth >= 450 && setIsHoveringWelcome(false)}
          >
            <p className="text-white text-base leading-relaxed mb-3" style={{ fontWeight: '300' }}>
              Hi 👋 I'm The Wellness AI, how can I help?
            </p>
            <p className="text-xs text-gray-400" style={{ fontWeight: '300' }}>
              The Wellness • Just now
            </p>
            
            {/* X Close Button - always visible on mobile/tablet, appears on hover on desktop */}
            {(isHoveringWelcome || windowWidth < 1024) && (
              <button
                onClick={(e) => {
                  e.stopPropagation(); // Prevent bubble click when closing
                  setShowWelcomePopup(false);
                }}
                className="absolute -top-2 -right-2 w-6 h-6 hover:bg-gray-700 rounded-full flex items-center justify-center text-white hover:text-gray-200 text-sm transition-all duration-500"
                style={{ backgroundColor: '#111111', cursor: 'pointer' }}
              >
                <X size={14} />
              </button>
            )}
          </div>
          
          {/* Response Option Bubbles - Only show on desktop */}
          {windowWidth >= 450 && (
            <div className="flex gap-2 justify-end pr-4 animate-[whatsappSlideDown_0.4s_ease-out_0.3s_both]">
              <button
                onClick={() => {
                  setShowWelcomePopup(false);
                  window.location.href = 'tel:02039513429';
                }}
                className="whatsapp-welcome-button text-white rounded-full text-sm transition-all duration-200 shadow-md"
                style={{ padding: '12px 24px', fontWeight: '400', cursor: 'pointer', backgroundColor: '#1f2937dd', marginBottom: '6px' }}
              >
                Call Now
              </button>
              <button
                onClick={() => {
                  setShowWelcomePopup(false);
                  window.open('https://api.whatsapp.com/send/?phone=%2B447961280835&text=I+would+like+to+enquire+about+a+service+at+The+Wellness.+I+am+interested+in%3A&type=phone_number&app_absent=0', '_blank');
                }}
                className="whatsapp-welcome-button text-white rounded-full text-sm transition-all duration-200 shadow-md"
                style={{ padding: '12px 24px', fontWeight: '400', cursor: 'pointer', backgroundColor: '#1f2937dd', marginBottom: '6px' }}
              >
                Connect to WhatsApp
              </button>
            </div>
          )}
        </div>
      )}

      {/* Chat Widget */}
      {isOpen && (
        <div 
          className={`fixed flex flex-col border border-[rgba(0,0,0,0.05)] overflow-hidden ${windowWidth < 450 ? 'mobile-chat-widget' : ''}`}
          style={{ 
            width: windowWidth < 450 ? '100vw' : '400px', 
            height: windowWidth < 450 ? `${windowHeight}px` : Math.min(700, windowHeight - 160), // Space for navbar on desktop
            maxHeight: windowWidth < 450 ? `${windowHeight}px` : Math.min(700, windowHeight - 160),
            bottom: windowWidth < 450 ? 0 : '85px', // Positioned above the chat button (24px bottom + 52px button height + 9px gap)
            right: windowWidth < 450 ? 0 : '24px',
            borderRadius: windowWidth < 450 ? 0 : '24px',
            boxShadow: windowWidth < 450 ? 'none' : '0 20px 60px rgba(0,0,0,0.15)',
            backgroundColor: '#111111', 
            zIndex: windowWidth < 450 ? 10000 : 9998,
            position: 'fixed'
          }}
        >
          <div className="w-full h-full flex flex-col" style={{ backgroundColor: '#111111' }}>
          {/* Header */}
          <div style={{ backgroundColor: '#111111' }}>
            <div className="flex items-center justify-between" style={{ padding: '16px 20px 14px 20px' }}>
              <div style={{ paddingLeft: '10px' }}>
                <h3 className="font-georgia text-base font-normal text-white">The Wellness AI</h3>
              </div>
              <div className="flex gap-2" style={{ marginRight: '-5px' }}>
                <button
                  onClick={() => setIsOpen(false)}
                  className="hover:bg-white/20 p-2 rounded-full transition-all duration-200 cursor-pointer"
                  aria-label="Close chat"
                >
                  <X size={18} className="text-white" />
                </button>
              </div>
            </div>
            <div style={{ height: '1px', backgroundColor: '#374151', width: '100%' }}></div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 hide-scrollbar" style={{ 
            backgroundColor: '#111111',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none'
          }}>
            {messages.map((message) => (
              <ChatBubble 
                key={message.id} 
                message={message} 
                onActionClick={handleSendMessage}
              />
            ))}
            {isTyping && (
              <div style={{ padding: '16px 40px 16px 16px' }}>
                <div className="inline-block rounded-full" style={{ backgroundColor: '#2a2a2a', padding: '12px 20px' }}>
                  <div className="flex gap-2">
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-[typing_1.4s_infinite]"></span>
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-[typing_1.4s_infinite_0.2s]"></span>
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-[typing_1.4s_infinite_0.4s]"></span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Bottom Section Wrapper */}
          <div style={{ backgroundColor: '#111111', borderBottomLeftRadius: windowWidth < 450 ? 0 : '24px', borderBottomRightRadius: windowWidth < 450 ? 0 : '24px' }}>
            {/* Suggested Actions - Now positioned above input */}
            {suggestedActions.length > 0 && (
              <QuickActions actions={suggestedActions} onActionClick={handleActionClick} />
            )}
            
            {/* Input */}
            <div style={{ padding: '12px' }}>
              <ChatInput
                value={inputValue}
                onChange={setInputValue}
                onSend={handleSendMessage}
                disabled={isTyping}
              />
            </div>

            {/* Privacy Notice */}
            {showPrivacyNotice && (
              <div style={{ padding: '0 12px 12px 12px' }}>
                <div className="border border-gray-700 relative" style={{ backgroundColor: '#2a2a2a', padding: '14px 20px', borderRadius: '12px' }}>
                <p className="text-xs text-gray-400 leading-relaxed" style={{ paddingRight: '30px' }}>
                  By chatting with us, you agree to the monitoring and recording of this chat to deliver our services and processing of your personal data in accordance with our Privacy Policy.{' '}
                  <a href="/privacy" className="text-gray-300 underline hover:text-white transition-colors">
                    See our Privacy Policy
                  </a>.
                </p>
                <button 
                  onClick={() => setShowPrivacyNotice(false)}
                  className="text-gray-500 hover:text-gray-300 transition-colors cursor-pointer"
                  style={{ position: 'absolute', top: '50%', transform: 'translateY(-50%)', right: '16px' }}
                >
                  <X size={18} />
                </button>
              </div>
            </div>
          )}
          </div>
          </div>
        </div>
      )}

      <style jsx global>{`
        @keyframes typing {
          0%, 60%, 100% {
            transform: translateY(0);
            opacity: 0.7;
          }
          30% {
            transform: translateY(-10px);
            opacity: 1;
          }
        }
        
        @keyframes fadeInUp {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes wellnessBubbleIn {
          0% {
            opacity: 0;
            transform: translateY(12px) scale(0.95);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        
        @keyframes whatsappSlideDown {
          0% {
            opacity: 0;
            transform: translateY(-20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes arrowDown {
          0% {
            opacity: 0;
            transform: scale(0.5) rotate(-180deg);
          }
          100% {
            opacity: 1;
            transform: scale(1) rotate(0deg);
          }
        }
      `}</style>
    </>
  );
}