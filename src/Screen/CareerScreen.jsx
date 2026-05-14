import React from "react";

const CareerScreen = () => {
  return (
    <div className="bg-[#020617] text-white font-sans selection:bg-cyan-500 selection:text-black min-h-screen">
      {/* 1. HERO SECTION - Layout Seirama tapi Tumpukan Gambar Beda */}
      <section className="relative py-28 overflow-hidden border-b border-slate-900">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-cyan-500/5 blur-[120px] -z-0"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-7 text-center lg:text-left">
              <div className="flex items-center gap-4 mb-8 justify-center lg:justify-start">
                <div className="w-16 h-[1px] bg-cyan-500"></div>
                <h2 className="text-cyan-500 font-bold tracking-[0.4em] uppercase text-[10px]">
                  Future Builders Wanted
                </h2>
              </div>

              <h1 className="text-6xl md:text-7xl font-black mb-10 leading-[0.95] tracking-[-0.06em] uppercase">
                Evolution <br />
                Starts <br />
                <span className="text-cyan-400 italic">Here.</span>
              </h1>

              <p className="text-slate-400 text-lg leading-relaxed max-w-xl mx-auto lg:mx-0 font-normal">
                Bergabunglah dengan tim kreatif kami di{" "}
                <span className="text-white">Digital Laboratory</span>. Kami
                mencari individu yang berani menantang batasan teknologi dan
                seni.
              </p>
            </div>

            {/* 2. DYNAMIC STACK - Tumpukan Gambar yang Berbeda dari About Us */}
            <div className="lg:col-span-5 relative h-[500px] hidden lg:block">
              {/* Gambar Atas - Miring ke Kanan */}
              <div className="absolute top-0 right-0 w-64 h-80 rounded-3xl overflow-hidden border-4 border-slate-900 shadow-2xl transform rotate-6 hover:rotate-0 transition-all duration-500 z-20 group">
                <img
                  src="/hero1.jpg"
                  alt="Culture"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                />
              </div>

              {/* Gambar Bawah - Miring ke Kiri & Masuk ke Belakang */}
              <div className="absolute bottom-0 left-0 w-64 h-80 rounded-3xl overflow-hidden border-4 border-slate-900 shadow-2xl transform -rotate-12 hover:rotate-0 transition-all duration-500 z-10 group">
                <img
                  src="/game1.jpg"
                  alt="Team"
                  className="w-full h-full object-cover opacity-50 group-hover:opacity-100 transition-all duration-700"
                />
              </div>

              {/* Aksen Angka/Teks Melayang buat nambah variasi */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 opacity-10">
                <span className="text-[12rem] font-black italic tracking-tighter text-slate-700">
                  JOIN.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SPLIT CONTENT SECTION - Info & Positions */}
      <section className="py-32 relative bg-[#020617]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-20">
            {/* SISI KIRI: WORK VIBE */}
            <div className="lg:col-span-5 space-y-16 text-left">
              <div>
                <h3 className="text-5xl font-black mb-12 tracking-tighter uppercase italic leading-none">
                  Work <br />
                  <span className="text-cyan-400 font-light">Vibe.</span>
                </h3>

                <div className="space-y-12">
                  <div className="group border-l-4 border-slate-800 pl-8 hover:border-cyan-500 transition-all">
                    <p className="text-cyan-400 font-bold tracking-widest uppercase text-[10px] mb-3">
                      01. Creative Autonomy
                    </p>
                    <h4 className="text-2xl font-bold text-white leading-tight tracking-tighter italic">
                      Bekerja dengan Kebebasan Tanpa Micro-management.
                    </h4>
                  </div>
                  <div className="group border-l-4 border-slate-800 pl-8 hover:border-cyan-500 transition-all">
                    <p className="text-cyan-400 font-bold tracking-widest uppercase text-[10px] mb-3">
                      02. Modern Tech
                    </p>
                    <h4 className="text-2xl font-bold text-white leading-tight tracking-tighter italic">
                      Mastering Next.js, Blender, and AI Systems.
                    </h4>
                  </div>
                </div>
              </div>
            </div>

            {/* SISI KANAN: OPEN POSITIONS */}
            <div className="lg:col-span-7">
              <div className="bg-[#020617] border-4 border-slate-900 p-10 md:p-16 rounded-[60px] shadow-2xl relative overflow-hidden group">
                <h3 className="text-4xl font-black mb-12 uppercase italic tracking-tighter underline decoration-cyan-500 underline-offset-8 decoration-4">
                  Open <span className="text-cyan-400">Positions.</span>
                </h3>

                <div className="space-y-6">
                  {[
                    { title: "Next.js Architect", category: "Development" },
                    { title: "3D Visualizer", category: "Creative" },
                    { title: "History Researcher", category: "Content" },
                  ].map((job, i) => (
                    <div
                      key={i}
                      className="group p-6 border-2 border-slate-800 rounded-3xl flex justify-between items-center hover:border-cyan-500 transition-all cursor-pointer bg-slate-900/5"
                    >
                      <div className="text-left">
                        <h5 className="text-2xl font-bold group-hover:text-cyan-400 transition-colors tracking-tighter italic">
                          {job.title}
                        </h5>
                        <p className="text-[10px] text-slate-500 uppercase tracking-widest font-black mt-2">
                          {job.category}
                        </p>
                      </div>
                      <div className="w-12 h-12 rounded-full bg-slate-950 border border-slate-800 flex items-center justify-center group-hover:bg-cyan-500 group-hover:text-slate-950 transition-all font-black text-xl">
                        →
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-12 pt-10 border-t border-slate-900 text-center">
                  <button className="group relative w-full py-6 bg-cyan-500 text-slate-950 font-black text-xl rounded-2xl overflow-hidden transition-all hover:shadow-lg shadow-cyan-500/20 active:scale-95">
                    <span className="relative z-10 flex items-center justify-center gap-3 uppercase tracking-widest">
                      Send CV / Portfolio{" "}
                      <span className="group-hover:translate-x-2 transition-transform">
                        →
                      </span>
                    </span>
                    <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CareerScreen;
