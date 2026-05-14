import React from "react";

const Hero = () => {
  return (
    <section
      className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-slate-950 text-white"
      style={{
        // Gradient overlay diubah menjadi radial agar fokus cahaya ada di tengah
        backgroundImage: `linear-gradient(to bottom, rgba(2, 6, 23, 0.8), rgba(2, 6, 23, 0.7)), url('/hero1.jpg')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Aksen Cahaya diatur agar menyebar dari tengah */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-cyan-600/10 blur-[130px] rounded-full"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Kontainer Teks: Menggunakan flex-col dan items-center untuk merata tengah */}
        <div className="flex flex-col items-center text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 max-w-4xl">
            Best game developer <br />
            service for your <span className="text-cyan-500">website</span>.
          </h1>

          <p className="text-slate-300 text-lg md:text-xl mb-10 max-w-2xl leading-relaxed">
            Get the best experience for your gaming journey. Don't lose anymore
            players for the slowest development of your game studios.
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <button className="bg-cyan-500 hover:bg-cyan-600 text-white px-8 py-4 rounded font-bold transition-all flex items-center gap-2 uppercase tracking-wide shadow-[0_0_20px_rgba(6,182,212,0.3)]">
              GET STARTED NOW
            </button>
            <button className="border border-white/40 hover:bg-white hover:text-black px-8 py-4 rounded font-bold transition-all uppercase tracking-wide">
              CHECK PRICING
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
