import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Import komponen dasar
import Navbar from "./Navbar/navbar";
import Footer from "./Navbar/footer";
import Hero from "./website/Hero";
import AboutSection from "./website/About";
import FeatureCard from "./website/FeatureCards";
import Services from "./website/Services";
import Studio from "./website/studio";
import Games from "./website/Games";
import Career from "./website/career";
import Contact from "./website/Contact";

// IMPORT INI YANG HARUS ADA:
import AboutScreen from "./Screen/AboutScreen";
import ContactScreen from "./Screen/ContactScreen";
import CareerScreen from "./Screen/CareerScreen";
import StudioScreen from "./Screen/StudioScreen";
import GamesScreen from "./Screen/GamesScreen";

function App() {
  return (
    <Router>
      <div className="bg-slate-950 min-h-screen">
        <Navbar />
        <Routes>
          {/* Rute untuk Halaman Utama */}
          <Route
            path="/"
            element={
              <>
                <Hero />
                <FeatureCard />
                <AboutSection />
                <Services />
                <Studio />
                <Games />
                <Career />
                <Contact />
              </>
            }
          />

          {/* RUTE AMAN: Begitu ditekan "About Us", lari ke sini */}
          <Route path="/about" element={<AboutScreen />} />
          <Route path="/games" element={<GamesScreen />} />
          <Route path="/studios" element={<StudioScreen />} />
          <Route path="/careers" element={<CareerScreen />} />
          <Route path="/contact" element={<ContactScreen />} />
          <Route path="/about" element={<AboutScreen />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
