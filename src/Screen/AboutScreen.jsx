import React from "react";

const AboutScreen = () => {
  return (
    <div className="bg-slate-950 text-white font-sans">
      {/* 1. HERO SECTION ABOUT */}
      <section className="relative py-32 overflow-hidden border-b border-slate-900">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-cyan-500/5 blur-[120px] -z-0"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-cyan-400 font-bold tracking-[0.3em] uppercase mb-6 flex items-center gap-3 text-sm">
                <span className="w-12 h-[1px] bg-cyan-400"></span> The Journey
              </h2>
              <h1 className="text-6xl md:text-7xl font-black mb-8 leading-[1.1]">
                Digital Laboratory <br />
                <span className="text-cyan-400 italic">Redefined.</span>
              </h1>
              <p className="text-slate-400 text-lg leading-relaxed max-w-xl">
                PT Tempat Bermain Indonesia bukan sekadar studio IT. Kami adalah
                persimpangan antara teknologi canggih, seni desain 3D, dan
                edukasi sejarah yang imersif.
              </p>
            </div>
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
              <div className="relative bg-slate-900 rounded-3xl overflow-hidden border border-slate-800">
                <img
                  src="/hero1.jpg"
                  alt="Studio Life"
                  className="w-full h-[450px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PHILOSOPHY & VALUES (PANJANG) */}
      <section className="py-24 bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h3 className="text-3xl font-bold mb-6">
              Membangun Ekosistem Digital yang Aman & Ceria
            </h3>
            <p className="text-slate-400">
              Kami percaya bahwa dunia digital harus menjadi tempat eksplorasi
              tanpa rasa takut. Dari pengembangan <strong>Next.js</strong> yang
              cepat hingga desain <strong>3D realistis</strong> untuk Nostro
              Cafe, kualitas adalah harga mati.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                t: "Inovasi Next-Gen",
                d: "Memanfaatkan React dan Tailwind untuk performa web terbaik.",
                i: "🚀",
              },
              {
                t: "Visual 3D Realistis",
                d: "Branding produk dengan detail tekstur industri dan minimalis.",
                i: "💎",
              },
              {
                t: "Edukasi Global",
                d: "Membawa sejarah dunia ke layar Anda melalui Digital Laboratory.",
                i: "🌍",
              },
            ].map((v, i) => (
              <div
                key={i}
                className="p-10 bg-slate-950 rounded-3xl border border-slate-800 hover:border-cyan-500/50 transition-all group"
              >
                <div className="text-4xl mb-6 group-hover:scale-110 transition-transform inline-block">
                  {v.i}
                </div>
                <h4 className="text-xl font-bold mb-4">{v.t}</h4>
                <p className="text-slate-500 text-sm leading-relaxed">{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. THE "DIGITAL LABORATORY" STORY */}
      <section className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2 order-2 lg:order-1">
              <div className="grid grid-cols-2 gap-4">
                <img
                  src="/game1.jpg"
                  className="rounded-2xl border border-slate-800"
                  alt="Work"
                />
                <img
                  src="/hero1.jpg"
                  className="rounded-2xl mt-8 border border-slate-800"
                  alt="Work"
                />
              </div>
            </div>
            <div className="lg:w-1/2 order-1 lg:order-2">
              <h3 className="text-4xl font-bold mb-8">
                Eksplorasi Tanpa Batas di{" "}
                <span className="text-cyan-400">YouTube</span>
              </h3>
              <div className="space-y-6 text-slate-400">
                <p>
                  Melalui channel <strong>Digital Laboratory</strong>, kami
                  telah memproduksi konten narasi mendalam tentang misteri
                  Atlantis, Stonehenge, hingga legenda Nusantara. Ini adalah
                  bentuk pengabdian kami untuk membuat sejarah menjadi relevan
                  kembali bagi generasi digital.
                </p>
                <p>
                  Setiap video dirancang dengan riset mendalam, script berdurasi
                  10 menit yang kaya informasi, dan visualisasi AI yang memukau.
                  Kami tidak hanya memberi tahu; kami membawa Anda ke sana.
                </p>
              </div>
              <div className="mt-10 flex gap-8 border-t border-slate-800 pt-8">
                <div>
                  <div className="text-3xl font-bold text-white">100+</div>
                  <div className="text-xs text-cyan-500 uppercase tracking-widest mt-1">
                    Research Hours
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-white">4K</div>
                  <div className="text-xs text-cyan-500 uppercase tracking-widest mt-1">
                    Visual Quality
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. TECH STACK & ENGINE - THE POWERHOUSE */}
      <section className="py-32 bg-slate-950 relative overflow-hidden">
        {/* Dekorasi Cahaya Neon */}
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/10 blur-[150px] rounded-full"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <h3 className="text-cyan-400 font-bold tracking-[0.2em] uppercase text-sm mb-4">
              Our Tech Stack
            </h3>
            <h4 className="text-4xl md:text-5xl font-black italic">
              Engineered for <br /> Infinite Exploration.
            </h4>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: "React & Next.js", desc: "Core Development", icon: "⚛️" },
              { name: "Tailwind CSS", desc: "Modern Styling", icon: "🎨" },
              {
                name: "Three.js / Blender",
                desc: "3D Immersive Experience",
                icon: "🧊",
              },
              {
                name: "AI Production",
                desc: "Narrative & Visual Assets",
                icon: "🤖",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="group p-8 bg-slate-900/40 border border-slate-800 rounded-[32px] hover:bg-slate-800/60 hover:border-cyan-500/50 transition-all duration-500"
              >
                <div className="text-4xl mb-6 group-hover:rotate-12 transition-transform duration-500">
                  {item.icon}
                </div>
                <div className="text-xl font-bold text-white mb-1 tracking-tighter">
                  {item.name}
                </div>
                <div className="text-[10px] text-cyan-500 uppercase tracking-widest font-semibold">
                  {item.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CALL TO ACTION - DIGITAL LABORATORY FOCUS */}
      <section className="pb-32 bg-slate-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="relative rounded-[50px] overflow-hidden p-12 md:p-24 text-center border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900">
            {/* Animated Grid Background */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>

            <h2 className="text-5xl md:text-7xl font-black mb-8 leading-tight relative z-10 tracking-tighter">
              Ready to Explore <br />
              <span className="text-cyan-400 text-shadow-glow">
                The Unknown?
              </span>
            </h2>
            <p className="text-slate-400 text-lg mb-12 max-w-2xl mx-auto relative z-10 leading-relaxed">
              Bergabunglah dalam perjalanan kami mengungkap misteri dunia dan
              teknologi masa depan bersama <strong>Digital Laboratory</strong>.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6 relative z-10">
              <button className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-12 py-5 rounded-2xl font-black text-lg transition-all hover:shadow-[0_0_30px_rgba(34,211,238,0.4)] active:scale-95">
                MULAI KOLABORASI
              </button>
              <button className="bg-transparent hover:bg-white/5 text-white px-12 py-5 rounded-2xl font-black text-lg transition-all border-2 border-white/10 hover:border-white/20">
                SUBSCRIBE CHANNEL
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutScreen;
