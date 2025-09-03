import React from "react";

const messages = [
  { id: 1, text: "Hey, how are you?", sender: "me", time: "10:00 AM" },
  { id: 2, text: "I’m good, thanks!", sender: "them", time: "10:02 AM" },
  { id: 3, text: "Let’s catch up later.", sender: "me", time: "10:05 AM" },
];

export default function ChatArea() {
  return (
    <div className="h-screen w-3/4 flex flex-col bg-gray-50 rounded-l-2xl shadow-inner">
      {/* Header */}
      <div className="flex justify-between items-center p-4 shadow-md">
        <div>
          <h3 className="font-semibold">Alice</h3>
          <p className="text-sm text-gray-500">Typing...</p>
        </div>
        <div className="flex space-x-4">
          <button className="p-2 bg-white rounded-xl shadow-md hover:shadow-lg transition duration-300">📞</button>
          <button className="p-2 bg-white rounded-xl shadow-md hover:shadow-lg transition duration-300">🎥</button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div key={msg.id}
            className={`max-w-xs p-3 rounded-xl shadow-md ${
              msg.sender === "me" ? "bg-blue-200 ml-auto text-right" : "bg-gray-200 mr-auto text-left"
            }`}>
            <p>{msg.text}</p>
            <span className="block text-xs text-gray-600 mt-1">{msg.time}</span>
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="p-4 flex items-center space-x-2 shadow-inner">
        <input type="text" placeholder="Type a message..."
          className="flex-1 p-2 rounded-xl shadow-inner focus:outline-none" />
        <button className="p-2 bg-blue-500 text-white rounded-xl shadow-md hover:shadow-lg transition duration-300">
          ➤
        </button>
      </div>
    </div>
  );
}
