/* eslint-disable @next/next/no-img-element */
"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";


export default function UserLogin() {

const router = useRouter();
  const [username, setUsername] = useState("Admin");
  const [password, setPassword] = useState("123");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault(); 
    router.push("/Home");
  };


  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#161042]">
      <img
        src="/dpWorldBgLogo.jpg"
        alt="Logo"
        className="absolute inset-0 z-0 h-full w-full object-cover"
      />

      <div
        className="relative z-10 flex min-h-screen w-[45%] flex-col justify-between bg-white px-16 py-10"
        style={{ clipPath: "polygon(0 0, 100% 0, 74% 100%, 0% 100%)" }}
      >
        <div>
          <img
            src="/DP_World.png"
            alt="DP World Logo"
            className="h-24 w-auto max-w-42.5 object-contain"
          />
        </div>

      <form onSubmit={handleLogin}>
        <div className="flex w-full max-w-75 flex-col gap-6">
          <input
            type="text"
            placeholder="Username"
            className="w-full border-0 border-b border-gray-400 bg-transparent py-2 text-sm text-gray-800 placeholder-gray-500 focus:outline-none"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full border-0 border-b border-gray-400 bg-transparent py-2 text-sm text-gray-800 placeholder-gray-500 focus:outline-none"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          />

          <button
            type="submit" 
            className="w-full cursor-pointer rounded border-0 bg-[#c8102e] py-2.5 text-sm font-semibold text-white transition duration-200 ease-in-out hover:-translate-y-px hover:bg-[#a30c24]">Log In
          </button>
        </div>
      </form>
        <p className="text-xs text-gray-400">All rights reserved to DP World</p>

      </div>
    </div>
  );




}
