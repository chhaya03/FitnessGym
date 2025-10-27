import React, { useState } from "react";
import "./ChatBot.css";
import { Bot, Mic, X } from "lucide-react";

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showGreeting, setShowGreeting] = useState(true);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const toggleChat = () => {
    setIsOpen(!isOpen);
    setShowGreeting(false); 
  };

  const handleSend = () => {
    if (!input.trim()) return;
    const newMessage = { text: input, sender: "user" };
    setMessages((prev) => [...prev, newMessage]);
    setInput("");

    // Simulate a bot reply
    setTimeout(() => {
      const botReply = {
        text: "Thanks for your message! I’ll get back to you soon 💪",
        sender: "bot",
      };
      setMessages((prev) => [...prev, botReply]);
    }, 1000);
  };

  return (
    <div className="chatbot-container">
      {/* Greeting Cloud */}
      {showGreeting && !isOpen && (
        <div className="chatbot-bubble">
          Hi 👋 I’m <strong>FitBot!</strong> How can I help you today?
        </div>
      )}

      {/* Floating Icon */}
      {!isOpen && (
        <button className="chatbot-icon" onClick={toggleChat}>
            <Bot size={38}/>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="chatbot-window">
          <div className="chatbot-header">
            <span>🤖 FitBot Assistant</span>
            <button className="close-btn" onClick={toggleChat}>
              <X size={18} />
            </button>
          </div>

          <div className="chatbot-messages">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`chat-message ${
                  msg.sender === "user" ? "user" : "bot"
                }`}
              >
                {msg.text}
              </div>
            ))}
          </div>

          <div className="chatbot-input">
            <input
              type="text"
              placeholder="Type your message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
            />
            <button onClick={handleSend}>Send</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatBot;
