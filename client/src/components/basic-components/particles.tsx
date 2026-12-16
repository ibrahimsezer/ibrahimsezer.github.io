"use client";

import { useState } from "react";
import Particles from "../magicui/particles";
import { MarqueeDemo } from "./marquee-components";
import PingPongGame from "./PingPongGame";

export function ParticlesDemo() {
  const [color] = useState("#8B5CF6"); // Modern purple color

  return (
    <section className="relative w-full min-h-screen bg-gradient-to-br from-gray-900 to-black mt-0 overflow-hidden">
      <div className="relative z-10 w-full flex flex-col items-center">
        <div className="w-full py-12">
          <h3 className="text-3xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-indigo-300 mb-8">
            Latest Articles
          </h3>
          <MarqueeDemo />
        </div>

        <div className="w-full px-4 pt-6 pb-28">
          <h3 className="text-2xl sm:text-3xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-purple-400 to-rose-400 mb-6">
            Take a Quick Break
          </h3>
          <PingPongGame />
        </div>
      </div>

      <Particles
        className="absolute inset-0 z-0 pointer-events-none"
        quantity={200}
        ease={100}
        color={color}
        refresh
        staticity={30}
      />
    </section>
  );
}
