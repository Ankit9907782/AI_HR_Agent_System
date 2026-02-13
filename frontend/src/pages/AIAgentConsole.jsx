// import React, { useState, useRef, useEffect } from "react";
// import { chatAgent } from "../services/api";

// export default function AIAgentConsole() {
//   const [messages, setMessages] = useState([]);
//   const [input, setInput] = useState("");
//   const [isTyping, setIsTyping] = useState(false);
//   const chatContainerRef = useRef();

//   const sendMsg = async () => {
//     if (!input.trim()) return;
//     const userMsg = { role: "user", text: input, time: new Date().toLocaleTimeString() };
//     setMessages(p => [...p, userMsg]);
//     setInput("");
//     setIsTyping(true);

//     const res = await chatAgent(input);
//     setIsTyping(false);
//     const aiMsg = { role: "ai", text: res.data.reply || "No response", time: new Date().toLocaleTimeString() };
//     setMessages(p => [...p, aiMsg]);
//   };

//   useEffect(() => {
//     chatContainerRef.current?.scrollTo({ top: chatContainerRef.current.scrollHeight, behavior: 'smooth' });
//   }, [messages, isTyping]);

//   return (
//     <main className="md:ml-64 mt-24 px-6 sm:px-10 dark:bg-gray-900 min-h-screen">
//       <h1 className="text-3xl font-bold text-indigo-600 dark:text-indigo-400 mb-6">AI HR Agent</h1>

//       <div ref={chatContainerRef} className="bg-white dark:bg-gray-700 border rounded-xl p-4 sm:p-6 h-[60vh] overflow-y-auto shadow-md flex flex-col gap-3">
//         {messages.map((m,i) => (
//           <div key={i} className={`p-3 rounded-lg max-w-full break-words ${m.role==='user'?'bg-indigo-100 self-end':'bg-gray-100 dark:bg-gray-600 self-start'}`}>
//             <div>{m.text}</div>
//             <span className="text-xs text-gray-400 dark:text-gray-300">{m.time}</span>
//           </div>
//         ))}
//         {isTyping && <div className="italic text-gray-500 dark:text-gray-300">AI is typing...</div>}
//       </div>

//       <div className="flex flex-col sm:flex-row gap-3 mt-4">
//         <input
//           className="flex-1 border p-3 rounded-lg dark:bg-gray-800 dark:text-gray-100"
//           placeholder="Ask AI something..."
//           value={input}
//           onChange={(e) => setInput(e.target.value)}
//           onKeyDown={e => e.key==='Enter' && sendMsg()}
//         />
//         <button
//           onClick={sendMsg}
//           className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition"
//         >
//           Send
//         </button>
//       </div>
//     </main>
//   );
// }



import React, { useState, useRef, useEffect } from "react";
import { chatAgent } from "../services/api";

export default function AIAgentConsole() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [error, setError] = useState("");
  const chatContainerRef = useRef(null);

  const sendMsg = async () => {
    if (!input.trim()) return;

    const userMsg = {
      role: "user",
      text: input,
      time: new Date().toLocaleTimeString(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);
    setError("");

    try {
      const res = await chatAgent(input);

      const aiMsg = {
        role: "ai",
        text: res?.data?.reply || "No response",
        time: new Date().toLocaleTimeString(),
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      setError("AI service unavailable.");
    } finally {
      setIsTyping(false);
    }
  };

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages, isTyping]);

  return (
    <main className="md:ml-64 mt-20 px-4 sm:px-8 dark:bg-gray-900 min-h-screen">
      <h1 className="text-2xl sm:text-3xl font-bold text-indigo-600 dark:text-indigo-400 mb-6">
        AI HR Agent
      </h1>

      <div
        ref={chatContainerRef}
        className="bg-white dark:bg-gray-800 border rounded-xl p-4 h-[60vh] overflow-y-auto shadow-md flex flex-col gap-3"
      >
        {messages.length === 0 && (
          <p className="text-gray-400 text-center">Start conversation with AI...</p>
        )}

        {messages.map((m, i) => (
          <div
            key={i}
            className={`p-3 rounded-lg max-w-[85%] break-words ${
              m.role === "user"
                ? "bg-indigo-100 self-end"
                : "bg-gray-100 dark:bg-gray-700 self-start"
            }`}
          >
            <div>{m.text}</div>
            <span className="text-xs text-gray-400">{m.time}</span>
          </div>
        ))}

        {isTyping && (
          <div className="italic text-gray-500 text-sm">AI is typing...</div>
        )}
      </div>

      {error && (
        <p className="text-red-500 text-sm mt-2">{error}</p>
      )}

      <div className="flex flex-col sm:flex-row gap-3 mt-4">
        <input
          className="flex-1 border p-3 rounded-lg dark:bg-gray-800 dark:text-gray-100"
          placeholder="Ask AI something..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMsg()}
        />
        <button
          onClick={sendMsg}
          disabled={isTyping}
          className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition disabled:opacity-50"
        >
          Send
        </button>
      </div>
    </main>
  );
}
