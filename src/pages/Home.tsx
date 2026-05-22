// import React from "react";

import ContactList from "@/components/ContactList";

export default function Home() {
  return (
    <>
      <h1 className="text-3xl text-center bg-mint-200 text-shadow">
        Hello Tailwind
      </h1>
      <ContactList />
      {/* Utility Class */}
      <div className="flex items-center my-6 max-w-sm bg-white mx-auto rounded-xl shadow-lg outline-black/5 p-6 gap-x-4 dark:bg-slate-800 dark:shadow-none">
        <img src="/images/chat.png" alt="Chat" className="size-12" />
        <div>
          <div className="text-xl font-medium text-black dark:text-white">
            ChitChat
          </div>
          <p className="text-gray-500 dark:text-gray-400">
            Your have a new message!
          </p>
        </div>
      </div>
      {/* Create Button */}
      <div className="flex flex-col items-center gap-4 p-6">
        {/* Basic Button */}
        <button className="btn btn-primary">Primary</button>
        <button className="px-4 py-2 min-w-36 bg-gray-500 text-white rounded hover:bg-gray-600 cursor-pointer">
          Secondary
        </button>
        <button className="px-4 py-2 min-w-36 bg-red-500 text-white rounded hover:bg-red-600 cursor-pointer">
          Danger
        </button>
        {/* Gradient Button */}
        <button
          className="px-4 py-2 min-w-36 text-white rounded
        bg-linear-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 cursor-pointer"
        >
          Gradient
        </button>

        {/* Button with shadow */}
        <button className="px-4 py-2 min-w-36 bg-indigo-500 text-white rounded shadow-lg hover:bg-indigo-600 cursor-pointer">
          With Shadow
        </button>

        {/* Round full Button */}
        <button className="px-4 py-2 min-w-36 bg-green-500 text-white rounded-full hover:bg-green-600 cursor-pointer">
          Round Full
        </button>

        {/* Button Sizes */}
        <button className="px-4 py-2 min-w-36 bg-blue-500 text-white rounded hover:bg-blue-600 cursor-pointer text-sm">
          Small
        </button>
        <button className="px-4 py-2 min-w-36 bg-blue-500 text-white rounded hover:bg-blue-600 cursor-pointer">
          Default
        </button>
        <button className="px-4 py-2 min-w-36 bg-blue-500 text-white rounded hover:bg-blue-600 cursor-pointer text-lg">
          Large
        </button>

        {/* Disable Button */}
        <button className="px-4 py-2 min-w-36 bg-blue-500 text-white rounded hover:bg-blue-600 cursor-not-allowed opacity-50">
          Disable
        </button>

        {/* Button with icons */}
        <button className="px-4 py-2 min-w-36 bg-blue-500 text-white rounded hover:bg-blue-600 cursor-pointer flex items-center gap-2">
          <img src="/images/chat.png" alt="Chat" className="size-5" />
          Chat
        </button>

        {/* Button with Animation (Button with Click Effect) */}
        <button className="px-4 py-2 min-w-36 bg-yellow-500 text-white rounded hover:bg-yellow-600 cursor-pointer transition transform active:scale-95">
          Animated
        </button>
      </div>
    </>
  );
}
