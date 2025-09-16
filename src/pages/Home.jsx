import React from "react";
import Header from "../components/FinisherHeaderBackground";
import { Link } from "react-router-dom";
import { Typewriter } from "react-simple-typewriter";

export default function Home() {
  return (
    <div className="relative h-[77vh] flex bg-black/60 px-4 flex-col items-center justify-center mt-3 overflow-hidden">
      <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 min-h-[5.5rem] text-center">
        I'm{" "}
        <span className="text-blue-500 block">
          <Typewriter
            words={[
              "a Full-Stack Developer",
              "a Java Backend Engineer",
              "a React Wizard",
            ]}
            loop
            cursor
            cursorStyle="_"
            typeSpeed={80}
            deleteSpeed={40}
            delaySpeed={1500}
          />
        </span>
      </h1>

      <p className="text-xl text-white/70 mt-4 text-center max-w-xl">
        Need a website that actually works? I build sleek, scalable solutions
        that get results.
      </p>

      {/* Fixed-position button */}
      <Link
        to="/about"
        className="absolute bottom-16 inline-block px-6 py-3 bg-purple-700 hover:text-black transition duration-300 ease-in-out shadow text-white font-bold rounded-md"
      >
        Learn More About Me
      </Link>
      </div>
    
  );
}
