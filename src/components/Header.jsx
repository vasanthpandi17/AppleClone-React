import React from "react";

export default function Header() {
  return (
    <header className="flex items-center justify-between px-8 py-4 bg-black/80 fixed top-0 left-0 w-full backdrop-blur-md z-50">
      <a href="#home" className="flex items-center space-x-2">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg"
          alt="Apple"
          className="h-6 invert"
        />
        <span className="font-semibold text-lg">Apple Store</span>
      </a>
      <nav className="hidden md:flex space-x-8 text-gray-300">
        <a href="#iphone" className="hover:text-white">iPhone</a>
        <a href="#macbook" className="hover:text-white">MacBook</a>
        <a href="#ipad" className="hover:text-white">iPad</a>
        <a href="#airpods" className="hover:text-white">AirPods</a>
        <a href="#watch" className="hover:text-white">Watch</a>
      </nav>
      <button className="bg-white text-black px-4 py-1 rounded-full hover:bg-gray-300 transition">
        Buy
      </button>
    </header>
  );
}

