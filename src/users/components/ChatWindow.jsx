import React, { useState, useEffect, useRef } from "react";

function ChatWindow({ onClose }) {
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hey! How can I help you today? 😊" },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages((prev) => [...prev, { sender: "user", text: input.trim() }]);
    setInput("");
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: "Thanks for your message! A campus agent will get back soon.",
        },
      ]);
    }, 900);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  return (
    <div
      style={{
        position: "fixed",
        bottom: "90px",
        right: "24px",
        width: "340px",
        maxWidth: "90vw",
        height: "460px",
        background:
          "linear-gradient(135deg, #f8fafc 0%, #f1f5f9 65%, #e0f2fe 100%)",
        borderRadius: "20px",
        boxShadow: "0 18px 40px rgba(100,116,139,0.18)",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        zIndex: 9999,
        border: "1px solid #cbd5e1",
      }}
    >
      
      <div
        style={{
          padding: "12px 14px",
          background:
            "linear-gradient(90deg,#38bdf8 0%,#e0e7ff 70%,#f1f5f9 100%)",
          color: "#083344",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "10px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div
            style={{
              width: "30px",
              height: "30px",
              borderRadius: "50%",
              background: "#e0f2fe",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "16px",
            }}
          >
            💬
          </div>
          <div>
            <div style={{ fontSize: "13px", fontWeight: 600 }}>
              Campus Assist Bot
            </div>
            <div
              style={{
                fontSize: "11px",
                opacity: 0.77,
                display: "flex",
                alignItems: "center",
                gap: "4px",
              }}
            >
              <span
                style={{
                  width: "6px",
                  height: "6px",
                  borderRadius: "50%",
                  background: "#22c55e",
                  boxShadow: "0 0 0 4px rgba(16,185,129,0.11)",
                }}
              ></span>
              Online
            </div>
          </div>
        </div>

        <button
          onClick={onClose}
          style={{
            border: "none",
            background: "#f1f5f9",
            borderRadius: "50%",
            width: "26px",
            height: "26px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#64748b",
            cursor: "pointer",
            fontSize: "15px",
            boxShadow: "0 1px 5px rgba(145,158,171,0.07)",
          }}
        >
          ✕
        </button>
      </div>

     
      <div
        style={{
          flex: 1,
          padding: "14px 14px 6px",
          overflowY: "auto",
          background:
            "radial-gradient(circle at 15% 20%,#e0f7fa 10%,transparent 40%), radial-gradient(circle at 95% 80%, #e0e7ff 13%, transparent 40%), #f3f6f8",
        }}
      >
        {messages.map((msg, index) => {
          const isUser = msg.sender === "user";
          return (
            <div
              key={index}
              style={{
                display: "flex",
                justifyContent: isUser ? "flex-end" : "flex-start",
                marginBottom: "8px",
              }}
            >
              {!isUser && (
                <div
                  style={{
                    width: "24px",
                    height: "24px",
                    borderRadius: "50%",
                    background: "#e0f2fe",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "12px",
                    color: "#475569",
                    marginRight: "7px",
                  }}
                >
                  🤖
                </div>
              )}
              <div
                style={{
                  maxWidth: "75%",
                  padding: "10px 12px",
                  borderRadius: isUser
                    ? "16px 16px 4px 16px"
                    : "16px 16px 16px 4px",
                  fontSize: "13px",
                  lineHeight: 1.5,
                  background: isUser
                    ? "linear-gradient(135deg, #38bdf8, #a7f3d0)"
                    : "#e0e7ef",
                  color: isUser ? "#18181b" : "#334155",
                  border: isUser
                    ? "1px solid #bae6fd"
                    : "1px solid #cbd5e1",
                  boxShadow: isUser
                    ? "0 2px 12px #bae6fd90"
                    : "0 2px 8px #e2e8f090",
                  marginLeft: isUser ? 0 : "0.2em",
                  marginRight: isUser ? "0.2em" : 0,
                }}
              >
                {msg.text}
              </div>
            </div>
          );
        })}

        {isTyping && (
          <div style={{ display: "flex", alignItems: "center", gap: "7px", marginTop: "2px" }}>
            <div
              style={{
                width: "24px",
                height: "24px",
                borderRadius: "50%",
                background: "#e0f2fe",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "12px",
                color: "#475569",
              }}
            >
              🤖
            </div>
            <div
              style={{
                padding: "6px 11px",
                borderRadius: "14px",
                background: "#e0e7ef",
                border: "1px solid #cbd5e1",
                display: "flex",
                alignItems: "center",
                gap: "4px",
              }}
            >
              {[0, 1, 2].map((dot) => (
                <span
                  key={dot}
                  style={{
                    width: "6px",
                    height: "6px",
                    borderRadius: "50%",
                    background: "#94a3b8",
                    opacity: 0.65,
                    animation: "typingBlink 1s infinite ease-in-out",
                    animationDelay: `${dot * 0.18}s`,
                  }}
                />
              ))}
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

   
      <div
        style={{
          padding: "11px 13px 12px",
          borderTop: "1px solid #e0e7ef",
          background: "#f8fafc",
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          rows={1}
          style={{
            flex: 1,
            resize: "none",
            padding: "10px 12px",
            borderRadius: "13px",
            border: "1px solid #cbd5e1",
            outline: "none",
            fontSize: "14px",
            background: "#f3f6f8",
            color: "#334155",
            maxHeight: "70px",
            boxShadow: "0 1.5px 8px #cbd5e110",
          }}
          placeholder="Type your message..."
        />
        <button
          onClick={handleSend}
          style={{
            width: "40px",
            height: "40px",
            borderRadius: "50%",
            border: "none",
            cursor: "pointer",
            background:
              input.trim().length === 0
                ? "#e0e7ef"
                : "linear-gradient(135deg, #38bdf8, #22d3ee)",
            color: input.trim().length === 0 ? "#94a3b8" : "#fff",
            fontSize: "17px",
            boxShadow:
              input.trim().length === 0
                ? "0 0 0 rgba(0,0,0,0)"
                : "0 6px 18px #bae6fd99",
            transition: "background 0.2s, box-shadow 0.18s",
          }}
        >
          ➤
        </button>
      </div>
    </div>
  );
}


export function ChatLauncher() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {open && <ChatWindow onClose={() => setOpen(false)} />}

      <button
        onClick={() => setOpen((prev) => !prev)}
        style={{
          position: "fixed",
          bottom: "24px",
          right: "24px",
          width: "56px",
          height: "56px",
          borderRadius: "50%",
          border: "none",
          background:
            "linear-gradient(135deg, #bae6fd 0%, #e0e7ff 80%, #fff 100%)",
          boxShadow: "0 8px 25px #cbd5e1b0",
          cursor: "pointer",
          color: "#0e7490",
          fontSize: "26px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 9998,
        }}
      >
        {open ? "✕" : "💬"}
      </button>
    </>
  );
}

export default ChatWindow;
