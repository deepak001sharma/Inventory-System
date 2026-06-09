import React, { useState } from "react";
import Chat from "../pages/Chat";
import './Floatingchatbot.css';

const FloatingChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Chat Window */}
      {isOpen && (
        <div className="chat-popup">
          <div className="chat-header">
            <span>🤖 AI Assistant</span>

            <button
              onClick={() => setIsOpen(false)}
              className="close-btn"
            >
              ✖
            </button>
          </div>

          <Chat />
        </div>
      )}

      {/* Floating Button */}
      <button
        className="chat-float-btn"
        onClick={() => setIsOpen(true)}
        
  
      >
        💬
      </button>
    </>
  );
};

export default FloatingChatbot;