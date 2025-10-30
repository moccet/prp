import { useState, KeyboardEvent, useEffect, useRef } from 'react';
import { Send, Mic, MicOff } from 'lucide-react';

interface ChatInputProps {
  value: string;
  onChange: (value: string) => void;
  onSend: (message: string) => void;
  disabled?: boolean;
}

export default function ChatInput({ value, onChange, onSend, disabled }: ChatInputProps) {
  const [charCount, setCharCount] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const recognitionRef = useRef<any>(null);

  const handleKeyPress = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    if (newValue.length <= 500) {
      onChange(newValue);
      setCharCount(newValue.length);
    }
  };

  const handleSend = () => {
    if (value.trim() && !disabled) {
      onSend(value);
      setCharCount(0);
    }
  };

  // Initialize speech recognition
  useEffect(() => {
    if (typeof window !== 'undefined' && ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onresult = (event: any) => {
        let finalTranscript = '';
        let interimTranscript = '';

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += transcript + ' ';
          } else {
            interimTranscript += transcript;
          }
        }

        if (finalTranscript) {
          onChange(value + finalTranscript);
          setCharCount((value + finalTranscript).length);
        } else if (interimTranscript && !value) {
          onChange(interimTranscript);
          setCharCount(interimTranscript.length);
        }
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        setIsRecording(false);
        setIsListening(false);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
        if (isRecording) {
          // Restart if still recording
          recognitionRef.current.start();
        }
      };
    }
  }, [value, onChange, isRecording]);

  const toggleRecording = () => {
    if (!recognitionRef.current) {
      alert('Speech recognition is not supported in your browser. Please use Chrome or Edge.');
      return;
    }

    if (isRecording) {
      setIsRecording(false);
      setIsListening(false);
      recognitionRef.current.stop();
    } else {
      setIsRecording(true);
      setIsListening(true);
      recognitionRef.current.start();
    }
  };

  return (
    <div style={{ 
      padding: '0px', 
      backgroundColor: '#1a1a1a', 
      borderRadius: '24px',
      border: isFocused ? '2px solid white' : '2px solid transparent',
      transition: 'border 0.2s ease'
    }}>
      <div className="relative flex items-center bg-[#2a2a2a] rounded-full" style={{ padding: '5px 5px 5px 15px' }}>
        {/* Microphone icon */}
        <button 
          onClick={toggleRecording}
          className={`transition-all duration-200 cursor-pointer ${
            isRecording 
              ? 'text-red-500 hover:text-red-400 animate-pulse' 
              : 'text-gray-400 hover:text-gray-300'
          }`} 
          style={{ marginRight: '12px' }}
          title={isRecording ? 'Stop recording' : 'Start voice input'}
        >
          {isRecording ? <MicOff size={18} /> : <Mic size={18} />}
        </button>
        
        {/* Input field */}
        <input
          type="text"
          value={value}
          onChange={handleChange}
          onKeyPress={handleKeyPress}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="Ask a question..."
          disabled={disabled}
          maxLength={500}
          className="flex-1 bg-transparent py-2 px-4 text-white placeholder-gray-500 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed"
          style={{ 
            fontSize: '16px', // Prevents zoom on iOS
            lineHeight: '20px'
          }}
        />
        
        {/* Send button */}
        <button
          onClick={handleSend}
          disabled={disabled || !value.trim()}
          className="mr-2 bg-gray-600 hover:bg-gray-500 text-white rounded-full flex items-center justify-center transition-all duration-200 cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
          style={{
            width: '36px',
            height: '36px',
            minWidth: '36px',
            minHeight: '36px',
            WebkitTapHighlightColor: 'transparent'
          }}
        >
          <Send size={16} className="ml-0.5" />
        </button>
      </div>
    </div>
  );
}