import React from "react";

const StudioScreen = () => {
  return (
    <div className="bg-[#020617] text-white font-sans selection:bg-cyan-500 selection:text-black min-h-screen">
      {/* 1. HERO SECTION - STRUKTUR UTUH, CUMA FIX UKURAN FONT */}
      <section className="relative pt-32 pb-20 overflow-hidden border-b border-slate-900">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-cyan-500/5 blur-[120px] -z-0"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            {/* Sisi Kiri: Font Size Konsisten (7xl) & Tracking Rapat */}
            <div className="lg:col-span-7 text-left">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-[1px] bg-cyan-500"></div>
                <h2 className="text-cyan-500 font-bold tracking-[0.4em] uppercase text-[10px]">
                  Visual Laboratory
                </h2>
              </div>

              {/* Ukuran md:text-7xl (Konsisten About Us) & tracking-[-0.06em] (Gaya image_467ce0.png) */}
              <h1 className="text-6xl md:text-7xl font-black mb-12 leading-[0.85] tracking-[-0.06em] uppercase">
                Digital <br />
                Laboratory <br />
                <span className="text-cyan-400 italic">Redefined.</span>
              </h1>

              <p className="text-slate-400 text-lg leading-relaxed max-w-xl font-normal border-l-2 border-slate-800 pl-6">
                Dapur produksi tempat kami meracik **Next.js** dan desain **3D**
                menjadi aset edukasi sejarah yang imersif untuk channel
                **Digital Laboratory**.
              </p>
            </div>

            {/* Sisi Kanan: Bento Grid (STRUKTUR UTUH TIDAK DIPANGKAS) */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              <div className="rounded-3xl overflow-hidden border-2 border-slate-800 aspect-square transform -rotate-3 hover:rotate-0 transition-all duration-500 shadow-2xl">
                <img
                  src="/hero1.jpg"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all"
                  alt="Studio 1"
                />
              </div>
              <div className="rounded-3xl overflow-hidden border-2 border-slate-800 aspect-square transform rotate-6 hover:rotate-0 transition-all duration-500 shadow-2xl mt-8">
                <img
                  src="/game1.jpg"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all"
                  alt="Studio 2"
                />
              </div>
              <div className="col-span-2 rounded-[40px] overflow-hidden border-2 border-slate-800 h-48 transform -rotate-2 hover:rotate-0 transition-all duration-500 shadow-2xl">
                <img
                  src="/hero1.jpg"
                  className="w-full h-full object-cover opacity-50 hover:opacity-100 transition-all"
                  alt="Studio 3"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. MASONRY GALLERY ARCHIVE - STRUKTUR UTUH TIDAK DIPANGKAS */}
      <section className="py-24 bg-[#020617]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-16">
            <h3 className="text-4xl font-black uppercase tracking-tighter italic">
              Studio <span className="text-cyan-400">Archives.</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-auto md:h-[900px]">
            {/* Slot 1: Main Work */}
            <div className="md:col-span-8 relative group overflow-hidden rounded-[40px] border-4 border-slate-900 shadow-2xl transform -rotate-1 hover:rotate-0 transition-all duration-700">
              <img
                src="/hero1.jpg"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                alt="Nostro Render"
              />
              <div className="absolute bottom-8 left-8 text-left">
                <h4 className="text-3xl font-black uppercase italic tracking-tighter">
                  Nostro Cafe Case Study
                </h4>
                <p className="text-cyan-400 font-bold text-[10px] tracking-widest mt-2 uppercase">
                  3D Visualization
                </p>
              </div>
            </div>

            {/* Slot 2: Tech Setup */}
            <div className="md:col-span-4 relative group overflow-hidden rounded-[40px] border-4 border-slate-900 shadow-2xl transform rotate-2 hover:rotate-0 transition-all duration-700">
              <img
                src="/game1.jpg"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all"
                alt="Nextjs Dev"
              />
            </div>

            {/* Slot 3: Small Detail */}
            <div className="md:col-span-4 relative group overflow-hidden rounded-[40px] border-4 border-slate-900 shadow-2xl transform rotate-1 hover:rotate-0 transition-all duration-700">
              <img
                src="/hero1.jpg"
                className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-all"
                alt="Detail Asset"
              />
            </div>

            {/* Slot 4: YouTube Content */}
            <div className="md:col-span-4 relative group overflow-hidden rounded-[40px] border-4 border-slate-900 shadow-2xl transform -rotate-2 hover:rotate-0 transition-all duration-700">
              <img
                src="/game1.jpg"
                className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-all"
                alt="Digital Laboratory Content"
              />
            </div>

            {/* Slot 5: Stats/Info Box */}
            <div className="md:col-span-4 bg-slate-900/20 border-4 border-slate-900 rounded-[40px] flex items-center justify-center p-8 text-center transform rotate-1">
              <div>
                <h4 className="text-5xl font-black text-cyan-400 italic tracking-[-0.05em]">
                  100+
                </h4>
                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-500 mt-2">
                  Assets Rendered
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SPECS & CTA - STRUKTUR UTUH TIDAK DIPANGKAS */}
      <section className="py-32 border-t border-slate-900 bg-slate-900/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-12">
              <h1 className="text-5xl font-black tracking-[-0.05em] uppercase leading-none text-center lg:text-left">
                Core <br />
                <span className="text-cyan-400 italic font-light">
                  Systems.
                </span>
              </h1>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="border-l-4 border-slate-800 pl-6 hover:border-cyan-500 transition-all group">
                  <p className="text-cyan-400 font-bold tracking-widest uppercase text-[10px] mb-2">
                    Web Arch
                  </p>
                  <h4 className="text-xl font-bold italic tracking-tighter">
                    Next.js 14
                  </h4>
                </div>
                <div className="border-l-4 border-slate-800 pl-6 hover:border-cyan-500 transition-all group">
                  <p className="text-cyan-400 font-bold tracking-widest uppercase text-[10px] mb-2">
                    3D Engine
                  </p>
                  <h4 className="text-xl font-bold italic tracking-tighter">
                    Blender / Cycles
                  </h4>
                </div>
              </div>
            </div>

            <div className="bg-[#020617] border-4 border-slate-900 p-12 rounded-[50px] shadow-2xl text-center relative overflow-hidden group">
              <h3 className="text-4xl font-black mb-8 uppercase italic underline decoration-cyan-500 underline-offset-8 decoration-4 tracking-tighter">
                Collaborate.
              </h3>
              <p className="text-slate-400 mb-10 leading-relaxed font-normal italic">
                Mari bicarakan konsep desain atau sistem IT kamu bersama tim
                laboratorium kami.
              </p>
              <button className="group relative w-full py-6 bg-cyan-500 text-slate-950 font-black text-xl rounded-2xl overflow-hidden transition-all hover:shadow-lg shadow-cyan-500/20 active:scale-95">
                <span className="relative z-10 flex items-center justify-center gap-3 uppercase tracking-widest font-black">
                  Send Inquiry{" "}
                  <span className="group-hover:translate-x-2 transition-transform">
                    →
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

export default StudioScreen;
