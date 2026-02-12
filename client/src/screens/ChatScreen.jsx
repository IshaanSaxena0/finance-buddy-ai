import React, { useState } from 'react';
import axios from 'axios';

function ChatScreen() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    { text: "Hello! I am your Finance Buddy. How can I help?", sender: "bot" }
  ]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    // 1. Add User Message to UI
    const newMessages = [...messages, { text: input, sender: "user" }];
    setMessages(newMessages);
    const msgToSend = input;
    setInput(""); // Clear input

    try {
      // 2. Send to Backend
      // Note: We use the /chat/test endpoint we created earlier
      const res = await axios.post(`http://127.0.0.1:8000/chat/test?user_input=${msgToSend}`);
      
      // 3. Add Bot Response to UI
      setMessages([...newMessages, { text: res.data.response, sender: "bot" }]);
    } catch (error) {
      console.error("API Error:", error);
      setMessages([...newMessages, { text: "Error: Could not connect to backend.", sender: "bot" }]);
    }
  };

  return (
    <div className="screen-container">
      <h2>Chat Buddy</h2>
      <div className="chat-window">
        {messages.map((msg, index) => (
          <div key={index} className={`message ${msg.sender}`}>
            {msg.text}
          </div>
        ))}
      </div>
      <div className="chat-input-area">
        <input 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message..."
          onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}

export default ChatScreen;