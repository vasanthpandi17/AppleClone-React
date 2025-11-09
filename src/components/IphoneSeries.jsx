import React from "react";

const iphones = [
  {
    name: "iPhone 15 Pro",
    img: "https://th.bing.com/th/id/OIP.CZujF0HIx63xu6maRw0NwwHaEK?w=285&h=180&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1",
  },
  {
    name: "iPhone 15",
    img: "data:image/webp;base64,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"
},
  {
    name: "iPhone 14 Pro",
    img: "https://th.bing.com/th/id/OIP.PHGRyGV0bUPlzNXYlNnPmwHaEo?w=244&h=180&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1",
  },
  {
    name: "iPhone SE",
    img: "https://th.bing.com/th/id/OIP.5JHyYsETZL9X5thi4Pm4WgHaJQ?w=146&h=186&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1",
  },
];

export default function IphoneSeries() {
  return (
    <section id="iphone" className="py-20 bg-gradient-to-b from-black via-gray-900 to-black">
      <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">iPhone Series</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 px-8 md:px-20">
        {iphones.map((phone, index) => (
          <div
            key={index}
            className="bg-gray-900 rounded-2xl overflow-hidden hover:scale-105 transition-transform duration-500 shadow-lg"
          >
            <img src={phone.img} alt={phone.name} className="w-full h-64 object-cover" />
            <div className="p-4 text-center">
              <h3 className="text-xl font-semibold mb-2">{phone.name}</h3>
              <a
                href="#buy"
                className="text-sm text-blue-400 hover:underline"
              >
                Learn More
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
