import React, { useState, useRef, useEffect } from "react";
import axios from "axios";
import { knowledgeBase, findAnswer } from "./knowledgeBase.js";

function Chat() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [copiedCodeId, setCopiedCodeId] = useState(null);
  const chatEndRef = useRef(null);

  const copyToClipboard = async (text, id) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedCodeId(id);
      setTimeout(() => setCopiedCodeId(null), 2000); // Reset after 2 seconds
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const typingDot = {
    width: "8px",
    height: "8px",
    backgroundColor: "#999",
    borderRadius: "50%",
    display: "inline-block",
    opacity: "0.4",
    animation: "typing 1.4s infinite"
  };

  const formatMessage = (text) => {
    if (!text) return [];
    
    const lines = text.split('\n');
    const formattedContent = [];
    let currentList = null;
    let currentSection = null;
    let inCodeBlock = false;
    let codeLines = [];
    let codeBlockId = 0;
    
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      
      // Handle code blocks
      if (line.trim().startsWith('```')) {
        if (inCodeBlock) {
          // End of code block
          formattedContent.push({ 
            type: 'code', 
            content: codeLines.join('\n'),
            id: `code-${codeBlockId++}`
          });
          codeLines = [];
          inCodeBlock = false;
        } else {
          // Start of code block
          if (currentList) {
            formattedContent.push({ type: 'list', items: currentList });
            currentList = null;
          }
          inCodeBlock = true;
        }
      }
      // Handle headings (lines with ** and ending with **)
      else if (line.startsWith('**') && line.endsWith('**')) {
        if (currentList) {
          formattedContent.push({ type: 'list', items: currentList });
          currentList = null;
        }
        const heading = line.replace(/\*\*/g, '');
        formattedContent.push({ type: 'heading', content: heading });
        currentSection = heading;
      }
      // Handle numbered lists (lines starting with numbers and dots)
      else if (/^\d+\./.test(line.trim())) {
        if (!inCodeBlock) {
          if (!currentList) {
            currentList = [];
          }
          const itemText = line.replace(/^\d+\.\s*/, '');
          currentList.push(itemText);
        } else {
          codeLines.push(line);
        }
      }
      // Handle empty lines
      else if (line.trim() === '') {
        if (inCodeBlock) {
          codeLines.push(line);
        } else {
          if (currentList) {
            formattedContent.push({ type: 'list', items: currentList });
            currentList = null;
          }
          formattedContent.push({ type: 'spacer' });
        }
      }
      // Handle regular paragraphs or code lines
      else if (line) {
        if (inCodeBlock) {
          codeLines.push(line);
        } else {
          if (currentList) {
            formattedContent.push({ type: 'list', items: currentList });
            currentList = null;
          }
          formattedContent.push({ type: 'paragraph', content: line.trim() });
        }
      }
    }
    
    // Add any remaining code block
    if (inCodeBlock && codeLines.length > 0) {
      formattedContent.push({ 
        type: 'code', 
        content: codeLines.join('\n'),
        id: `code-${codeBlockId++}`
      });
    }
    
    // Add any remaining list
    if (currentList) {
      formattedContent.push({ type: 'list', items: currentList });
    }
    
    return formattedContent;
  };

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chat]);

  const sendMessage = async () => {
    if (!message.trim() || isLoading) return;

    const newChat = [...chat, { role: "user", text: message }];
    setChat(newChat);
    setMessage("");
    setIsLoading(true);

    // First try to find answer in local knowledge base
    const localAnswer = findAnswer(message);
    
    if (localAnswer) {
      // Use local answer
      setTimeout(() => {
        setChat([
          ...newChat,
          { role: "bot", text: localAnswer }
        ]);
        setIsLoading(false);
      }, 500); // Small delay for better UX
    } else {
      // Fallback to API if no local answer found
      try {
        const res = await axios.post("http://localhost:5000/api/chatbot", {
          message
        });

        setChat([
          ...newChat,
          { role: "bot", text: res.data.reply }
        ]);

      } catch (error) {
        console.error(error);
        setChat([
          ...newChat,
          { role: "bot", text: "Sorry, something went wrong. Please try again." }
        ]);
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      <style>
        {`
          @keyframes typing {
            0%, 60%, 100% {
              transform: translateY(0);
              opacity: 0.4;
            }
            30% {
              transform: translateY(-10px);
              opacity: 1;
            }
          }
        `}
      </style>
      <div style={styles.container}>
        <div style={styles.chatContainer}>
          <div style={styles.header}>
            {/* <h3 style={styles.headerTitle}>Chat Assistant</h3> */}
          </div>
        
        <div style={styles.messagesContainer}>
          {chat.length === 0 ? (
            <div style={styles.welcomeMessage}>
              <p>Start a conversation! Type your message below.</p>
            </div>
          ) : (
            chat.map((msg, index) => (
              <div key={index} style={{
                ...styles.messageWrapper,
                justifyContent: msg.role === "user" ? "flex-end" : "flex-start"
              }}>
                <div style={{
                  ...styles.messageBubble,
                  backgroundColor: msg.role === "user" ? "#007bff" : "#f1f3f4",
                  color: msg.role === "user" ? "white" : "#333",
                  maxWidth: msg.role === "bot" ? "85%" : "70%"
                }}>
                  {msg.role === "user" ? (
                    <p style={styles.messageText}>{msg.text}</p>
                  ) : (
                    <div style={styles.formattedContent}>
                      {formatMessage(msg.text).map((item, itemIndex) => {
                        switch (item.type) {
                          case 'heading':
                            return (
                              <h4 key={itemIndex} style={styles.heading}>
                                {item.content}
                              </h4>
                            );
                          case 'list':
                            return (
                              <ol key={itemIndex} style={styles.numberedList}>
                                {item.items.map((listItem, listIndex) => (
                                  <li key={listIndex} style={styles.listItem}>
                                    {listItem}
                                  </li>
                                ))}
                              </ol>
                            );
                          case 'paragraph':
                            return (
                              <p key={itemIndex} style={styles.paragraph}>
                                {item.content}
                              </p>
                            );
                          case 'code':
                            return (
                              <div key={itemIndex} style={styles.codeContainer}>
                                <div style={styles.codeHeader}>
                                  <span style={styles.codeLanguage}>javascript</span>
                                  <button
                                    onClick={() => copyToClipboard(item.content, item.id)}
                                    style={{
                                      ...styles.copyButton,
                                      backgroundColor: copiedCodeId === item.id ? '#28a745' : '#6c757d'
                                    }}
                                  >
                                    {copiedCodeId === item.id ? 'Copied!' : 'Copy'}
                                  </button>
                                </div>
                                <pre style={styles.codeBlock}>
                                  <code>{item.content}</code>
                                </pre>
                              </div>
                            );
                          case 'spacer':
                            return <div key={itemIndex} style={styles.spacer} />;
                          default:
                            return null;
                        }
                      })}
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
          
          {isLoading && (
            <div style={styles.messageWrapper}>
              <div style={styles.messageBubble}>
                <div style={styles.typingIndicator}>
                  <span style={typingDot}></span>
                  <span style={{...typingDot, animationDelay: "0.2s"}}></span>
                  <span style={{...typingDot, animationDelay: "0.4s"}}></span>
                </div>
              </div>
            </div>
          )}
          
          <div ref={chatEndRef} />
        </div>

        <div style={styles.inputContainer}>
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message..."
            style={styles.input}
            disabled={isLoading}
          />
          <button 
            onClick={sendMessage} 
            disabled={isLoading || !message.trim()}
            style={{
              ...styles.sendButton,
              backgroundColor: (isLoading || !message.trim()) ? "#ccc" : "#007bff",
              cursor: (isLoading || !message.trim()) ? "not-allowed" : "pointer"
            }}
          >
            {isLoading ? "..." : "Send"}
          </button>
        </div>
      </div>
    </div>
  </>
  );
}

const styles = {
  container: {
    width: "100%",
    maxWidth: "100%",
    margin: "0",
    padding: "0",
    //hight: "100%",
    display: "flex",
    flexDirection: "column",
  },
  chatContainer: {
    backgroundColor: "white",
    borderRadius: "12px",
    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
    overflow: "hidden",
    border: "1px solid #e1e5e9",

    height: "100%",
    display: "flex",
    flexDirection: "column"

  },
  header: {
    
    backgroundColor: "#007bff",
    color: "white",
    padding: "16px 20px",
    textAlign: "center"
  },
  headerTitle: {
    margin: 0,
    fontSize: "18px",
    fontWeight: "600"
  },
  messagesContainer: {
    //height: "400px",
    flex: 1,
    overflowY: "auto",
    padding: "20px",
    backgroundColor: "#f8f9fa",
    display: "flex",
    flexDirection: "column"
  },
  welcomeMessage: {
    textAlign: "center",
    color: "#6c757d",
    padding: "40px 20px"
  },
  messageWrapper: {
    display: "flex",
    marginBottom: "12px"
  },
  messageBubble: {
    maxWidth: "70%",
    padding: "12px 16px",
    borderRadius: "18px",
    wordWrap: "break-word"
  },
  messageText: {
    margin: 0,
    fontSize: "14px",
    lineHeight: "1.4"
  },
  typingIndicator: {
    display: "flex",
    gap: "4px",
    padding: "8px 0"
  },
  inputContainer: {
    padding: "16px 20px",
    backgroundColor: "white",
    borderTop: "1px solid #e1e5e9",
    display: "flex",
    gap: "12px"
  },
  input: {
    flex: 1,
    padding: "12px 16px",
    border: "1px solid #ddd",
    borderRadius: "24px",
    fontSize: "14px",
    outline: "none",
    transition: "border-color 0.2s"
  },
  sendButton: {
    padding: "12px 24px",
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "24px",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.2s",
    minWidth: "80px"
  },
  formattedContent: {
    fontSize: "13px",
    lineHeight: "1.5"
  },
  heading: {
    margin: "16px 0 8px 0",
    fontSize: "15px",
    fontWeight: "700",
    color: "#2c3e50",
    borderBottom: "2px solid #3498db",
    paddingBottom: "4px"
  },
  numberedList: {
    margin: "8px 0",
    paddingLeft: "20px",
    listStylePosition: "outside"
  },
  listItem: {
    margin: "4px 0",
    fontSize: "13px",
    lineHeight: "1.4",
    color: "#34495e"
  },
  paragraph: {
    margin: "8px 0",
    fontSize: "13px",
    lineHeight: "1.4",
    color: "#34495e"
  },
  spacer: {
    height: "8px"
  },
  codeContainer: {
    margin: "12px 0",
    borderRadius: "8px",
    overflow: "hidden",
    border: "1px solid #e1e5e9",
    backgroundColor: "#f8f9fa"
  },
  codeHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "8px 12px",
    backgroundColor: "#e9ecef",
    borderBottom: "1px solid #dee2e6"
  },
  codeLanguage: {
    fontSize: "12px",
    fontWeight: "600",
    color: "#495057",
    textTransform: "uppercase"
  },
  copyButton: {
    padding: "4px 8px",
    fontSize: "11px",
    fontWeight: "500",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    transition: "all 0.2s ease"
  },
  codeBlock: {
    margin: 0,
    padding: "12px",
    backgroundColor: "#f8f9fa",
    fontSize: "12px",
    lineHeight: "1.5",
    overflow: "auto",
    fontFamily: "'Monaco', 'Menlo', 'Ubuntu Mono', monospace"
  }
};

export default Chat;