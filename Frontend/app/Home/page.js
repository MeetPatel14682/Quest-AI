"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const [stories, setStories] = useState([]);
  const router = useRouter();

  // fetch stories from your API/database
//   useEffect(() => {
//     const fetchStories = async () => {
//       try {
//         const res = await fetch("/api/stories"); // 👈 your API route
//         const data = await res.json();
//         setStories(data);
//       } catch (err) {
//         console.error("Failed to fetch stories", err);
//       }
//     };
//     fetchStories();
//   }, []);

  const handleLogout = () => {
    // clear auth logic here
    alert("Logged out!");
    router.push("/sign-in");
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-[#0a0a14] via-[#0b0f1c] to-[#0a0a14] text-white">
      
      {/* Section 1: View Previous Stories */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="py-16 px-6 "
      >
        <h2 className="text-3xl font-bold mb-6 text-center">📖 Your Previous Stories</h2>
        {stories.length === 0 ? (
          <p className="text-gray-300 text-center">No stories found.</p>
        ) : (
          <ul className="space-y-4 max-w-2xl mx-auto">
            {stories.map((story) => (
              <li
                key={story.id}
                className="p-4 bg-white/10 rounded-xl shadow hover:bg-white/20 cursor-pointer transition"
                onClick={() => router.push(`/stories/${story.id}`)}
              >
                <h3 className="text-xl font-semibold">{story.title}</h3>
                <p className="text-gray-300 text-sm line-clamp-2">{story.summary}</p>
              </li>
            ))}
          </ul>
        )}
      </motion.section>

      {/* Section 2: Create New Story */}
   

      {/* Section 3: Logout */}
     
    </div>
  );
}
