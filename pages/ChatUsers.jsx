import React from "react";

const users = [
  { id: 1, name: "Alice", lastMessage: "See you soon!", time: "2m ago", active: true, count: 2 },
  { id: 2, name: "Bob", lastMessage: "Got it.", time: "10m ago", active: false, count: 0 },
  { id: 3, name: "Charlie", lastMessage: "Thanks!", time: "1h ago", active: false, count: 5 },
];

export default function ChatUsers() {
  return (
    <div className="h-screen w-1/4 mt-5 bg-gray-50 flex flex-col shadow-inner p-4 rounded-r-2xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl text-center font-semibold">Chats</h2>
      </div>

      {/* Search Bar */}
      <input type="text" placeholder="Search"
        className="w-full p-2 mb-4 rounded-xl shadow-inner focus:outline-none" />

      {/* Users List */}
      <div className="overflow-y-auto space-y-2">
        {users.map((user) => (
          <div key={user.id}
            className={`flex items-center justify-between p-3 rounded-xl shadow-md cursor-pointer transition duration-300 hover:shadow-lg ${
              user.active ? "bg-blue-100" : "bg-white"
            }`}>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
              <div>
                <p className="font-medium">{user.name}</p>
                <p className="text-sm text-gray-500">{user.lastMessage}</p>
              </div>
            </div>
            {user.count > 0 && (
              <span className="px-2 py-1 text-xs bg-red-500 text-white rounded-full">
                {user.count}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
