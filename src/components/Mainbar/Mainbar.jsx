import React, { useContext, useState } from "react";
import './Mainbar.css';
import { Context } from "../../context/context.jsx";

const Mainbar = () => {
  const { messages, onSent } = useContext(Context);
  const [prompt, setPrompt] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (prompt.trim() !== "") {
      onSent(prompt); // send to backend
      setPrompt("");
    }
  };

  return (
    <div className="main">

      {/* Top Navigation */}
      <div className='top-nav'>
        <p className='logo'>Caraxes</p>
        <img src="pfp.jpg" alt="profile" className="pfp"/>
      </div>

      {/* Greeting Section */}
      <div className='greet'>
        <p><span>Rytsas, Daemon</span></p>
        <p className='2ndl'>Vezof jin azantys?</p>
      </div>

      {/* Chat Input */}
      <div className='search-container'>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Ask something..."
            className="search-bar"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
          />
          <button type="submit">Send</button>
        </form>
      </div>

      {/* Chat Messages */}
      <div className="chat-history">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={msg.sender === "user" ? "chat-user" : "chat-ai"}
          >
            <p>{msg.text}</p>
          </div>
        ))}
      </div>

    </div>
  );
};

export default Mainbar;
