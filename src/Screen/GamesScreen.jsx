import React from "react";

const GamesScreen = () => {
  return (
    <div className="bg-[#020617] text-white font-sans selection:bg-cyan-500 selection:text-black min-h-screen">
      {/* 1. HERO SECTION - Left Aligned, Gaya image_467ce0.png */}
      <section className="relative py-28 overflow-hidden border-b border-slate-900">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-cyan-500/5 blur-[120px] -z-0"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-7 text-center lg:text-left">
              {/* Garis & Label Sesuai image_467ce0.png */}
              <div className="flex items-center gap-4 mb-8 justify-center lg:justify-start">
                <div className="w-16 h-[1px] bg-cyan-500"></div>
                <h2 className="text-cyan-500 font-bold tracking-[0.4em] uppercase text-[10px]">
                  Playground Lab
                </h2>
              </div>

              {/* Font 7xl & Tracking Rapat Sesuai Referensi */}
              <h1 className="text-6xl md:text-7xl font-black mb-10 leading-[0.95] tracking-[-0.06em] uppercase">
                Leveling <br />
                The <br />
                <span className="text-cyan-400 italic">Reality.</span>
              </h1>

              {/* Paragraf Normal (Bukan Bold) */}
              <p className="text-slate-400 text-lg leading-relaxed max-w-xl mx-auto lg:mx-0 font-normal">
                Eksplorasi dunia virtual di luar jam kerja. Dari taktik di{" "}
                <span className="text-white">Valorant</span> hingga mekanik di{" "}
                <span className="text-white">Roblox</span>, setiap game adalah
                sumber inspirasi visual kami.
              </p>
            </div>

            {/* Signature Gambar Miring - Vibe Gaming */}
            <div className="relative group hidden md:block lg:col-span-5">
              <div className="relative z-10 w-4/5 ml-auto rounded-3xl overflow-hidden border-4 border-slate-900 shadow-2xl transform rotate-6 hover:rotate-0 transition-all duration-500">
                <img
                  src="/game1.jpg"
                  alt="Valorant Gameplay"
                  className="w-full h-80 object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                />
              </div>
              <div className="absolute top-10 left-0 z-0 w-3/4 rounded-3xl overflow-hidden border-4 border-slate-900 shadow-2xl transform -rotate-12 transition-all group-hover:rotate-0 duration-500">
                <img
                  src="/hero1.jpg"
                  alt="Gaming Setup"
                  className="w-full h-80 object-cover opacity-50 group-hover:opacity-100 transition-all duration-700"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. GAMES LIBRARY - Nampilin Game Sesuai Request Lo */}
      <section className="py-24 bg-[#020617]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-16">
            <h3 className="text-4xl font-black uppercase tracking-tighter italic">
              Personal <span className="text-cyan-400">Library.</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Valorant - Info Taktis */}
            <div className="group rounded-[40px] border-4 border-slate-900 overflow-hidden bg-slate-900/10 shadow-2xl">
              <div className="aspect-video overflow-hidden border-b-4 border-slate-900 relative">
                <img
                  src="/game1.jpg"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                  alt="Valorant"
                />
                <div className="absolute top-4 right-4 bg-cyan-500 text-slate-950 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                  Tactical FPS
                </div>
              </div>
              <div className="p-8">
                <h4 className="text-2xl font-black uppercase italic text-cyan-400 tracking-tighter">
                  Valorant
                </h4>
                <p className="text-slate-500 font-normal text-sm mt-4 leading-relaxed">
                  Analisis taktis dan koordinasi tim. Fokus pada akurasi visual
                  dan manajemen BIOS/System untuk performa maksimal.
                </p>
              </div>
            </div>

            {/* Roblox - Info Mekanik */}
            <div className="group rounded-[40px] border-4 border-slate-900 overflow-hidden bg-slate-900/10 shadow-2xl">
              <div className="aspect-video overflow-hidden border-b-4 border-slate-900 relative">
                <img
                  src="/hero1.jpg"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                  alt="Roblox"
                />
                <div className="absolute top-4 right-4 bg-cyan-500 text-slate-950 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                  Sandbox
                </div>
              </div>
              <div className="p-8">
                <h4 className="text-2xl font-black uppercase italic text-cyan-400 tracking-tighter">
                  Roblox
                </h4>
                <p className="text-slate-500 font-normal text-sm mt-4 leading-relaxed">
                  Eksperimen mekanik game dan sistem ekonomi virtual. Dari
                  enchants "Fishit" hingga optimasi script sandbox.
                </p>
              </div>
            </div>

            {/* Dynasty Warriors 9 - Info Simulasi */}
            <div className="group rounded-[40px] border-4 border-slate-900 overflow-hidden bg-slate-900/10 shadow-2xl">
              <div className="aspect-video overflow-hidden border-b-4 border-slate-900 relative">
                <img
                  src="/game1.jpg"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                  alt="DW9"
                />
                <div className="absolute top-4 right-4 bg-cyan-500 text-slate-950 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                  Action Sim
                </div>
              </div>
              <div className="p-8">
                <h4 className="text-2xl font-black uppercase italic text-cyan-400 tracking-tighter">
                  DW 9
                </h4>
                <p className="text-slate-500 font-normal text-sm mt-4 leading-relaxed">
                  Pengalaman simulasi perang kolosal dengan konfigurasi
                  controller yang presisi di platform digital.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CAPABILITIES - Info Teknis Gaming lo */}
      <section className="py-32 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-12">
              <h3 className="text-5xl font-black tracking-[-0.05em] uppercase leading-none">
                Play <br />
                <span className="text-cyan-400 italic font-light">Harder.</span>
              </h3>
              <div className="space-y-10">
                <div className="border-l-4 border-slate-800 pl-8 hover:border-cyan-500 transition-all group">
                  <p className="text-cyan-400 font-bold tracking-widest uppercase text-[10px] mb-2 text-left">
                    Hardware Optimization
                  </p>
                  <h4 className="text-2xl font-bold italic tracking-tighter text-left">
                    Riot Vanguard & BIOS Tuning
                  </h4>
                </div>
                <div className="border-l-4 border-slate-800 pl-8 hover:border-cyan-500 transition-all group text-left">
                  <p className="text-cyan-400 font-bold tracking-widest uppercase text-[10px] mb-2">
                    Input Control
                  </p>
                  <h4 className="text-2xl font-bold italic tracking-tighter text-left">
                    Custom Controller Mapping
                  </h4>
                </div>
              </div>
            </div>

            <div className="bg-[#020617] border-4 border-slate-900 p-12 rounded-[50px] shadow-2xl text-center relative overflow-hidden group">
              <h3 className="text-4xl font-black mb-8 uppercase italic underline decoration-cyan-500 underline-offset-8 decoration-4 tracking-tighter">
                GGWP.
              </h3>
              <p className="text-slate-400 mb-10 leading-relaxed font-normal italic">
                "Dunia game memberikan perspektif baru tentang bagaimana visual
                dan interaksi seharusnya dibangun."
              </p>
              <button className="group relative w-full py-6 bg-cyan-500 text-slate-950 font-black text-xl rounded-2xl overflow-hidden transition-all hover:shadow-lg shadow-cyan-500/20 active:scale-95">
                <span className="relative z-10 flex items-center justify-center gap-3 uppercase tracking-widest">
                  Back to Studio{" "}
                  <span className="group-hover:-translate-x-2 transition-transform">
                    ←
                  </span>
                </span>
                <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default GamesScreen;
