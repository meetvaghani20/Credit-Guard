import { useState } from 'react';
import Chatbot from 'react-chatbot-kit';
import 'react-chatbot-kit/build/main.css';
import config from './chatbotConfig';
import MessageParser from './MessageParser';
import ActionProvider from './ActionProvider';
import { MessageCircle, X, Minimize2 } from 'lucide-react';
import { Button } from './ui/button';
import { cn } from '@/lib/utils';

const LoanChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);

  return (
    <div className="fixed bottom-4 right-4 z-50" role="complementary" aria-label="Loan Matrix AI Assistant">
      {!isOpen ? (
        <Button
          onClick={() => setIsOpen(true)}
          className="h-14 w-14 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 bg-primary hover:bg-primary/90 text-primary-foreground"
          size="icon"
          aria-label="Open Loan Matrix AI Assistant chatbot"
        >
          <MessageCircle className="h-6 w-6" aria-hidden="true" />
        </Button>
      ) : (
        <div
          className={cn(
            "bg-background border border-border rounded-lg shadow-2xl transition-all duration-300 overflow-hidden",
            isMinimized ? "w-80 h-12" : "w-[400px] h-[600px] flex flex-col"
          )}
          role="dialog"
          aria-modal="true"
          aria-labelledby="chatbot-title"
          aria-describedby="chatbot-description"
        >
          {/* Header */}
          <div className="bg-primary text-primary-foreground px-4 py-3 flex items-center justify-between" role="banner">
            <div className="flex items-center gap-2">
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              <h3 id="chatbot-title" className="font-semibold text-sm">Loan Matrix Assistant</h3>
            </div>
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 text-primary-foreground hover:bg-primary-foreground/20"
                onClick={() => setIsMinimized(!isMinimized)}
                aria-label={isMinimized ? "Maximize chatbot" : "Minimize chatbot"}
              >
                <Minimize2 className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 text-primary-foreground hover:bg-primary-foreground/20"
                onClick={() => {
                  setIsOpen(false);
                  setIsMinimized(false);
                }}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Chatbot Container */}
          {!isMinimized && (
            <div className="flex-1 overflow-hidden">
              <div className="h-full [&_.react-chatbot-kit-chat-container]:h-full [&_.react-chatbot-kit-chat-inner-container]:h-full [&_.react-chatbot-kit-chat-message-container]:h-[calc(100%-60px)] [&_.react-chatbot-kit-chat-input-container]:border-t [&_.react-chatbot-kit-chat-input-container]:border-border [&_.react-chatbot-kit-chat-input]:border-border [&_.react-chatbot-kit-chat-btn-send]:bg-primary [&_.react-chatbot-kit-chat-btn-send]:text-primary-foreground [&_.react-chatbot-kit-chat-btn-send:hover]:bg-primary/90">
                <Chatbot
                  config={config}
                  messageParser={MessageParser}
                  actionProvider={ActionProvider}
                />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default LoanChatbot;