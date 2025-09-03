import React from "react";

export default function SidebarPage() {
  return (
    <div className="h-screen w-16 flex flex-col items-center justify-between p-4 icon-neo rounded-r-2xl">
      <div className="flex flex-col items-center space-y-4">
        <button className="p-3 icon-neo rounded-2xl shadow-md hover:shadow-lg transition duration-300 font-bold text-2xl mt-5 text-orange-400">
          S.
        </button>
      </div>
      <button className="p-3 mb-10 icon-neo rounded-2xl shadow-md hover:shadow-lg transition duration-300">
        <span className="text-orange-500 p-5">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
            class="size-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15M12 9l-3 3m0 0 3 3m-3-3h12.75"
            />
          </svg>
        </span>
      </button>
    </div>
  );
}
