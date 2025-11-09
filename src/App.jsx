import React from "react";
import Header from "./components/Header";
import HeroSlider from "./components/HeroSlider";
import IphoneSeries from "./components/IphoneSeries";
import AppleLaptop from "./components/AppleLaptop";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white font-sans">
      <Header />
      <HeroSlider />
      <IphoneSeries />
      <AppleLaptop />
      <Footer />
    </div>
  );
}



