"use client";

import { useEffect, useState } from "react";
import { SignedIn, SignedOut, SignInButton, UserButton, useUser } from "@clerk/nextjs";
import { useMutation, useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";

export default function Home() {
  const { user } = useUser();
  const syncUser = useMutation(api.users.syncUser);
  
  // NAYI CHEEZEIN: Messages lane aur naya type karne ke liye
  const messages = useQuery(api.messages.getMessages) || [];
  const sendMessage = useMutation(api.messages.sendMessage);
  const [newMessage, setNewMessage] = useState(""); // Input box ka data

  // User ko database mein save karne wala purana logic
  useEffect(() => {
    if (user) {
      syncUser({
        clerkId: user.id,
        email: user.emailAddresses[0].emailAddress,
        name: user.fullName || "User",
        imageUrl: user.imageUrl,
      });
    }
  }, [user, syncUser]);

  // Message bhejne wala function
  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault(); // Page refresh hone se roko
    if (newMessage.trim() === "" || !user) return; // Khali message mat bhejo

    // Convex mutation ko call karo
    await sendMessage({
      text: newMessage,
      senderId: user.id,
      senderName: user.fullName || "User",
      senderImage: user.imageUrl,
    });
    setNewMessage(""); // Bhejne ke baad input box khali kar do
  };

  return (
    <main className="flex min-h-screen flex-col items-center p-10 bg-gray-900 text-white">
      {/* Header Area */}
      <div className="flex w-full max-w-2xl justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Tars Live Chat</h1>
        <SignedIn>
          <UserButton afterSignOutUrl="/" />
        </SignedIn>
      </div>
      
      <SignedOut>
        <div className="bg-blue-600 px-6 py-2 rounded-md hover:bg-blue-700 cursor-pointer mt-20">
          <SignInButton mode="modal" />
        </div>
      </SignedOut>

      <SignedIn>
        {/* Asli Chat Box */}
        <div className="flex flex-col w-full max-w-2xl h-[65vh] bg-gray-800 rounded-lg p-4 shadow-xl">
          
          {/* Messages dikhane wali jagah */}
          <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-2">
            {messages.map((msg, index) => (
              <div key={index} className={`flex gap-3 ${msg.senderId === user?.id ? "flex-row-reverse" : "flex-row"}`}>
                <img src={msg.senderImage} alt="dp" className="w-10 h-10 rounded-full" />
                <div className={`px-4 py-2 rounded-lg max-w-[75%] ${msg.senderId === user?.id ? "bg-blue-600" : "bg-gray-700"}`}>
                  <p className="text-xs text-gray-300 mb-1">{msg.senderName}</p>
                  <p className="text-sm">{msg.text}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Type karne wala Input Area */}
          <form onSubmit={handleSendMessage} className="flex gap-2 mt-auto">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Type your message here..."
              className="flex-1 px-4 py-3 rounded-full bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button type="submit" className="bg-blue-600 px-6 py-3 rounded-full font-bold hover:bg-blue-700 transition">
              Send
            </button>
          </form>
        </div>
      </SignedIn>
    </main>
  );
}