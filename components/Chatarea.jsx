"use client";
import { useState, useRef } from "react";
import { FaPlus, FaMicrophone } from "react-icons/fa";
import { BsSoundwave } from "react-icons/bs";

export default function ChatArea() {
  const [message, setMessage] = useState(""); // ✅ single message input
  const [messages, setMessages] = useState([]); // ✅ chat history
  const [isLoading, setIsLoading] = useState(false);
  const textareaRef = useRef(null);

  // Dynamically resize textarea
  const handleInput = (e) => {
    const el = e.target;
    el.style.height = "auto";
    el.style.height = el.scrollHeight + "px";
    setMessage(el.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!message.trim()) return; // ✅ use message (not input)

    // Add user message to screen immediately
    const userMsg = { role: "user", text: message };
    setMessages((prev) => [...prev, userMsg]);
    setMessage("");
    setIsLoading(true);

    try {
      // Call API route
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });

      const data = await res.json();

      // Add AI reply
      const botMsg = { role: "assistant", text: data.reply };
      setMessages((prev) => [...prev, botMsg]);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle Enter key to send message
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="flex flex-col h-[100vh] text-gray-200 pb-15">
      {/* Chat messages area */}
      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
        {messages.length === 0 ? (
          <div className="flex justify-center items-center h-full">
            <h1 className="text-3xl text-gray-400">What can I help with?</h1>
          </div>
        ) : (
          messages.map((msg, i) => (
            <div
              key={i}
              className={`flex ${
                msg.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[70%] px-4 py-2 rounded-lg ${
                  msg.role === "user"
                    ? "bg-[#0c0c2c] text-white"
                    : "bg-gray-700 text-gray-100"
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))
        )}

        {/* Typing indicator */}
        {isLoading && (
          <div className="flex justify-start px-4 py-2">
            <div className="flex gap-1">
              <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
              <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
              <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
            </div>
          </div>
        )}
      </div>

      {/* Input section */}
      <div className="flex justify-center items-center relative py-3 border-t border-gray-700 rounded-full bg-[#0c0c2c]">
        <FaPlus className="absolute left-5 text-xl text-gray-400" />

        <form onSubmit={handleSubmit} className="w-[70%] flex justify-center">
          <textarea
            ref={textareaRef}
            value={message} // ✅ linked to message state
            onChange={handleInput}
            onKeyDown={handleKeyDown}
            className="w-full resize-none rounded-lg text-gray-100 p-3 pr-12 pl-4 outline-none focus:border-gray-400 text-sm leading-5 overflow-hidden"
            rows="1"
            placeholder="Message ChatGPT..."
          ></textarea>
        </form>

        <div className="flex absolute right-10 gap-4 text-gray-400">
          <FaMicrophone />
          <BsSoundwave />
        </div>
      </div>
    </div>
  );
}
