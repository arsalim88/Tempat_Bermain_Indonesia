import React from "react";

const ContactScreen = () => {
  return (
    <div className="bg-slate-950 text-white font-sans selection:bg-cyan-500 selection:text-black min-h-screen">
      {/* 1. HERO SECTION - Mengunci DNA Desain Halaman Depan */}
      <section className="relative py-28 overflow-hidden border-b border-slate-900">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-cyan-500/5 blur-[120px] -z-0"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="text-center lg:text-left">
              <h2 className="text-cyan-400 font-bold tracking-[0.3em] uppercase mb-4 flex items-center gap-3 justify-center lg:justify-start text-sm">
                <span className="w-12 h-[1px] bg-cyan-400"></span> Contact Us
              </h2>
              <h1 className="text-6xl md:text-7xl font-black mb-8 leading-[1.1] tracking-tighter">
                Let's Start Your <br />
                <span className="text-cyan-400 italic">New Story.</span>
              </h1>
              <p className="text-slate-400 text-lg leading-relaxed max-w-xl mx-auto lg:mx-0">
                Punya visi untuk proyek **Next.js** atau kolaborasi di **Digital
                Laboratory**? Kami di sini untuk mewujudkannya dengan kualitas
                terbaik.
              </p>
            </div>

            {/* Signature Sentuhan Gambar Miring (About Us Style) */}
            <div className="relative group hidden md:block">
              <div className="relative z-10 w-4/5 ml-auto rounded-3xl overflow-hidden border-4 border-slate-900 shadow-2xl transform rotate-2 transition-all group-hover:rotate-0 duration-500">
                <img
                  src="/hero1.jpg"
                  alt="Contact"
                  className="w-full h-80 object-cover opacity-60"
                />
              </div>
              <div className="absolute top-10 left-0 z-0 w-3/4 rounded-3xl overflow-hidden border-4 border-slate-900 shadow-2xl transform -rotate-3 transition-all group-hover:rotate-0 duration-500">
                <img
                  src="/game1.jpg"
                  alt="Work"
                  className="w-full h-80 object-cover opacity-40"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SPLIT CONTENT SECTION - Info Kiri, Form Kanan */}
      <section className="py-32 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-20">
            {/* SISI KIRI: INFORMASI KONTAK */}
            <div className="lg:col-span-5 space-y-16">
              <div>
                <h3 className="text-4xl font-bold mb-10 tracking-tight">
                  Information <span className="text-cyan-400">Hub.</span>
                </h3>

                <div className="space-y-12">
                  <div className="group">
                    <p className="text-cyan-400 font-bold tracking-widest uppercase text-xs mb-3">
                      Studio Location
                    </p>
                    <h4 className="text-2xl font-bold text-white leading-tight">
                      Bekasi, West Java <br /> Indonesia
                    </h4>
                  </div>

                  <div className="group">
                    <p className="text-cyan-400 font-bold tracking-widest uppercase text-xs mb-3">
                      Official Mail
                    </p>
                    <a
                      href="mailto:hello@tempatbermain.id"
                      className="text-2xl font-bold text-white hover:text-cyan-400 transition-colors"
                    >
                      hello@tempatbermain.id
                    </a>
                  </div>

                  <div className="group">
                    <p className="text-cyan-400 font-bold tracking-widest uppercase text-xs mb-3">
                      Digital Presence
                    </p>
                    <div className="flex flex-col gap-2">
                      <span className="text-xl font-bold italic">
                        YouTube: Digital Laboratory
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Box Khas About Us Style */}
              <div className="p-10 bg-slate-900/30 border border-slate-800 rounded-3xl relative overflow-hidden">
                <p className="text-slate-500 text-sm leading-relaxed italic">
                  "Kami berdedikasi menciptakan pengalaman bermain yang ceria,
                  aman, dan kreatif melalui solusi IT inovatif".
                </p>
              </div>
            </div>

            {/* SISI KANAN: FORM PESAN */}
            <div className="lg:col-span-7">
              <div className="bg-slate-900/20 border-2 border-slate-900 p-10 md:p-16 rounded-3xl relative overflow-hidden shadow-2xl transition-all hover:border-slate-800">
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-cyan-500/5 blur-3xl"></div>

                <h3 className="text-3xl font-bold mb-12 uppercase">
                  Send a <span className="text-cyan-400 italic">Message.</span>
                </h3>

                <form className="space-y-10">
                  <div className="grid md:grid-cols-2 gap-10">
                    <div className="relative group">
                      <label className="text-[10px] uppercase font-bold text-slate-500 group-focus-within:text-cyan-400 transition-colors tracking-widest ml-1">
                        Full Name
                      </label>
                      <input
                        type="text"
                        className="w-full bg-transparent border-b-2 border-slate-900 py-4 outline-none focus:border-cyan-500 text-xl font-bold transition-all placeholder:text-slate-800"
                        placeholder="Your Name"
                      />
                    </div>
                    <div className="relative group">
                      <label className="text-[10px] uppercase font-bold text-slate-500 group-focus-within:text-cyan-400 transition-colors tracking-widest ml-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        className="w-full bg-transparent border-b-2 border-slate-900 py-4 outline-none focus:border-cyan-500 text-xl font-bold transition-all placeholder:text-slate-800"
                        placeholder="hello@world.com"
                      />
                    </div>
                  </div>

                  <div className="relative group">
                    <label className="text-[10px] uppercase font-bold text-slate-500 group-focus-within:text-cyan-400 transition-colors tracking-widest ml-1">
                      Project Vision
                    </label>
                    <textarea
                      rows="3"
                      className="w-full bg-transparent border-b-2 border-slate-900 py-4 outline-none focus:border-cyan-500 text-xl font-bold transition-all resize-none placeholder:text-slate-800"
                      placeholder="Tell us your idea..."
                    ></textarea>
                  </div>

                  <button className="group relative w-full py-6 bg-cyan-500 text-slate-950 font-bold text-lg rounded-xl overflow-hidden transition-all hover:shadow-lg shadow-cyan-500/20">
                    <span className="relative z-10 flex items-center justify-center gap-3 uppercase tracking-widest">
                      Launch Message{" "}
                      <span className="group-hover:translate-x-2 transition-transform">
                        →
                      </span>
                    </span>
                    <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactScreen;
