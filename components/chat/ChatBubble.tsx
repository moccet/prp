import { ChatMessage } from '../../src/lib/chatbot/types';
import OptionCard from './OptionCard';

interface ChatBubbleProps {
  message: ChatMessage;
  onActionClick?: (text: string) => void;
}

export default function ChatBubble({ message, onActionClick }: ChatBubbleProps) {
  const isUser = message.role === 'user';

  // Function to clean and format the content
  const formatContent = (content: string) => {
    // Remove all asterisks used for formatting
    let formatted = content.replace(/\*\*/g, '').replace(/\*/g, '');
    
    // Clean up any markdown-style formatting
    formatted = formatted.replace(/^#+\s/gm, ''); // Remove headers
    formatted = formatted.replace(/__/g, ''); // Remove underscores
    
    return formatted;
  };

  // Function to render content with clickable "Learn more" buttons
  const renderContent = (content: string) => {
    const cleanContent = formatContent(content);
    
    // Check if content contains "Learn more" and split accordingly
    const parts = cleanContent.split(/(Learn more)/gi);
    
    if (parts.length > 1) {
      return (
        <span>
          {parts.map((part, index) => {
            if (part.toLowerCase() === 'learn more') {
              // Try to extract the treatment name from the content
              let treatmentContext = 'Tell me more about this treatment';
              
              // Check for common treatment keywords in the message
              const lowerContent = cleanContent.toLowerCase();
              if (lowerContent.includes('prp')) {
                treatmentContext = 'Tell me more about PRP therapy';
              } else if (lowerContent.includes('botox')) {
                treatmentContext = 'Tell me more about Botox';
              } else if (lowerContent.includes('filler')) {
                treatmentContext = 'Tell me more about dermal fillers';
              } else if (lowerContent.includes('laser')) {
                treatmentContext = 'Tell me more about laser treatments';
              } else if (lowerContent.includes('microneedling')) {
                treatmentContext = 'Tell me more about microneedling';
              } else if (lowerContent.includes('chemical peel')) {
                treatmentContext = 'Tell me more about chemical peels';
              }
              
              return (
                <span key={index}>
                  {' '}
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      console.log('Learn more clicked:', treatmentContext);
                      console.log('onActionClick available:', !!onActionClick);
                      if (onActionClick) {
                        onActionClick(treatmentContext);
                      } else {
                        console.error('onActionClick is not defined!');
                      }
                    }}
                    className="inline-block px-4 py-2 ml-1 text-sm font-medium text-white bg-blue-600 rounded-full hover:bg-blue-500 active:bg-blue-700 transition-all duration-200 transform hover:scale-105"
                    style={{ 
                      cursor: 'pointer',
                      border: 'none',
                      outline: 'none',
                      WebkitTapHighlightColor: 'transparent',
                      touchAction: 'manipulation',
                      userSelect: 'none',
                      position: 'relative',
                      zIndex: 10
                    }}
                    type="button"
                  >
                    Learn more →
                  </button>
                  {' '}
                </span>
              );
            }
            return <span key={index}>{part}</span>;
          })}
        </span>
      );
    }
    
    return <span>{cleanContent}</span>;
  };

  // Handle option cards for assistant messages
  if (!isUser && message.messageType === 'option' && message.metadata) {
    return (
      <div className="my-3 ml-0 mr-[60px]">
        <OptionCard
          title={message.metadata.title}
          price={message.metadata.price}
          description={message.metadata.description}
          content={message.content}
        />
      </div>
    );
  }

  // Handle header messages with different styling
  if (!isUser && message.messageType === 'header') {
    return (
      <div className="my-4 ml-0 mr-[60px]">
        <div className="inline-block">
          <p className="text-[14px] font-medium text-gray-800">{formatContent(message.content)}</p>
        </div>
      </div>
    );
  }

  // Regular text messages
  return (
    <div 
      className={`my-3 ${isUser ? 'ml-[40px] sm:ml-[60px] text-right' : 'mr-[20px] sm:mr-[60px]'}`}
      style={{ padding: isUser ? '8px 16px 8px 8px' : '8px 20px 8px 8px' }}
    >
      <div
        className={`inline-block rounded-[20px] text-[14px] leading-[1.6] font-['system-ui'] animate-[fadeIn_0.4s_ease] shadow-sm ${
          isUser
            ? 'bg-white text-[#1a1a1a]'
            : 'bg-[#2a2a2a] text-white'
        } max-w-[85%] sm:max-w-none`}
        style={{ padding: '12px 18px', fontWeight: 300, wordBreak: 'break-word' }}
      >
        <div className={`whitespace-pre-wrap ${isUser ? '' : 'text-left'}`}>
          {isUser ? <span>{message.content}</span> : renderContent(message.content)}
        </div>
      </div>
    </div>
  );
}