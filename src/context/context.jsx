import { createContext, useState } from "react";

export const Context = createContext();

const ContextProvider = ({ children }) => {
  const [messages, setMessages] = useState([]); // store chat history

  const onSent = async (prompt) => {
    try {
      const res = await fetch("http://localhost:5000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();

      // append user and AI messages
      setMessages((prev) => [
        ...prev,
        { sender: "user", text: prompt },
        { sender: "ai", text: data.response },
      ]);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Context.Provider value={{ messages, onSent }}>
      {children}
    </Context.Provider>
  );
};

export default ContextProvider;
