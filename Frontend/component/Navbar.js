"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Navbar() {
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState(false); // 👈 replace with real auth state

  const handleLogout = () => {
    setIsLoggedIn(false); // clear session (replace with auth logic)
    alert("Logged out!");
    router.push("/Sign_in");
  };

  return (
    <nav className="w-full fixed top-0 left-0 bg-black border-b border-purple-500/40 shadow-md shadow-purple-900/50 z-50">


      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Website Name */}
        <div
          onClick={() => router.push("/")}
          className="text-2xl font-bold cursor-pointer hover:text-indigo-400 transition"
        >
          🚀 StoryTeller
        </div>

        {/* Right Side Buttons */}
        <div className="flex gap-4">
          {!isLoggedIn ? (
            <>
              <button
                onClick={() => router.push("/Sign_up")}
                className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-lg px-5 py-2.5 text-center me-2 mb-2"
              >
                Sign Up
              </button>
              <button
                onClick={() => router.push("/Sign_in")}
                className="text-white h-auto bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-lg px-5 py-2.5 text-center me-2 mb-2"
              >
                Sign In
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => router.push("/create")}
                className="px-4 py-2 rounded-lg bg-green-600 hover:bg-green-700 transition"
              >
                Create Story
              </button>
              <button
                onClick={handleLogout}
                className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 transition"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
