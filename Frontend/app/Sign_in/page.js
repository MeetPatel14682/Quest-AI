"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { set } from "mongoose";

export default function SignInPage() {
  const [form, setform] = useState({email:"", password:""})
    const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form)
    alert("Sign in form submitted!");
    setform({email:"", password:""})
  };

  const handleChange=(e)=>{
    setform({...form, [e.target.name]:e.target.value})
  }


  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-[#0a0a14] via-[#0b0f1c] to-[#0a0a14] text-white overflow-hidden">
     
      {/* auth card */}
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: -10 }}
        transition={{ duration: 1 }}
        className="relative z-10 w-full max-w-md rounded-2xl bg-white/10 p-8 shadow-xl backdrop-blur-xl"
      >
        <h2 className="text-2xl font-bold text-center justify-center mb-2 flex gap-3 items-center"> <img className="invert-100 h-[50px] w-[100px]" src="/welcome.png" alt="" />Welcome Back</h2>
        <p className="text-center text-gray-300 mb-6">
          Continue your story by signing in.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="w-full rounded-xl bg-white/20 px-4 py-3 text-white placeholder-gray-300 focus:outline-none"
          />
          <div className="relative">
            <input
              type= {showPassword ? "text" : "password"}
              name="password"
              value={form.password }
              onChange={handleChange}
              placeholder="Password"
              className="w-full rounded-xl bg-white/20 px-4 py-3 text-white placeholder-gray-300 focus:outline-none"
            />
            {form.password.length != 0 && (<button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-3 text-sm text-gray-300">
                            {showPassword ? "Hide" : "Show"}
                        </button>)}
           
          </div>
          <button
            type="submit"
            className="w-full rounded-xl bg-indigo-500 px-4 py-3 font-semibold hover:bg-indigo-600 transition"
          >
            Sign In
          </button>
        </form>
      </motion.div>
    </div>
  );
}
