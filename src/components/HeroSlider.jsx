import React, { useState, useEffect } from "react";

const slides = [
  {
    title: "iPhone 15 Pro",
    subtitle: "Titanium. So strong. So light. So Pro.",
    image:
      "https://images.unsplash.com/photo-1616410011236-7a42121dd981?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8aXBob25lfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600",
  },
  {
    title: "MacBook Air M3",
    subtitle: "Powerful. Lightweight. Silent.",
    image:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1600&q=80",
  },
 

  {
    title: "Apple Watch Ultra",
    subtitle: "Adventure awaits. Explore more.",
    image:
      "https://images.unsplash.com/vector-1738924826685-6199f72579b4?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGlwYWQlMjBpbWFnZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600",
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === current ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-center text-center px-4">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              {slide.title}
            </h1>
            <p className="text-lg md:text-2xl text-gray-300 mb-6">
              {slide.subtitle}
            </p>
            <a
              href={`#${slide.title.toLowerCase().replace(/\s/g, "")}`}
              className="bg-white text-black px-6 py-2 rounded-full font-semibold hover:bg-gray-300 transition"
            >
              Learn More
            </a>
          </div>
        </div>
      ))}
    </section>
  );
}

