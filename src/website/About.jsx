import React from "react";

const About = () => {
  return (
    <section className="py-24 bg-slate-950 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="flex gap-4 items-end">
              <div className="w-2/3 rounded-3xl overflow-hidden border-4 border-slate-900 shadow-2xl transform -rotate-2">
                <img
                  src="/hero1.jpg"
                  alt="Work 1"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="w-1/2 rounded-3xl overflow-hidden border-4 border-slate-900 shadow-2xl transform rotate-3 translate-y-8">
                <img
                  src="/game1.jpg"
                  alt="Work 2"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Floating Experience Badge */}
            <div className="absolute top-10 -left-6 bg-white p-6 rounded-2xl shadow-xl border-l-8 border-cyan-500 flex flex-col items-center text-center animate-bounce-slow">
              <span className="text-4xl font-black text-slate-900">5+</span>
              <span className="text-xs font-bold text-slate-500 uppercase tracking-tighter leading-tight">
                Years of <br /> Excellence
              </span>
            </div>
          </div>

          {/* Bagian Kanan: Teks & Info */}
          <div className="lg:pl-10">
            <h2 className="text-cyan-400 font-bold tracking-widest uppercase mb-4 flex items-center gap-2">
              <span className="w-8 h-[2px] bg-cyan-400"></span> About Us
            </h2>
            <h3 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Welcome To Digital <br />
              <span className="text-cyan-400">Game Studio</span>
            </h3>
            <p className="text-slate-400 mb-8 leading-relaxed">
              Kami berdedikasi menciptakan pengalaman bermain yang ceria, aman,
              dan kreatif. Dengan tim ahli di bidang IT, kami membangun dunia
              digital yang inovatif untuk semua generasi.
            </p>

            {/* Highlight Features */}
            <div className="grid sm:grid-cols-2 gap-6 mb-10">
              <div className="flex items-start gap-4">
                <div className="bg-cyan-500/10 p-3 rounded-full text-cyan-400 text-2xl">
                  🎮
                </div>
                <div>
                  <h4 className="font-bold text-lg">Creative Design</h4>
                  <p className="text-slate-500 text-xs">
                    Inovasi tanpa batas di setiap proyek.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-cyan-500/10 p-3 rounded-full text-cyan-400 text-2xl">
                  🛡️
                </div>
                <div>
                  <h4 className="font-bold text-lg">Safety First</h4>
                  <p className="text-slate-500 text-xs">
                    Lingkungan bermain yang terjamin aman.
                  </p>
                </div>
              </div>
            </div>

            {/* Checklist List */}
            <ul className="space-y-4 mb-10">
              {[
                "High-quality game mechanics and assets",
                "User-friendly interface design",
                "Expert development for all platforms",
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-300">
                  <span className="bg-cyan-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-[10px]">
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            {/* Action Buttons */}
            <div className="flex items-center gap-6">
              <button className="bg-cyan-500 hover:bg-cyan-600 text-white px-8 py-4 rounded-lg font-bold transition-all shadow-lg shadow-cyan-500/20 uppercase tracking-wide text-sm">
                Discover More →
              </button>
              <button className="flex items-center gap-3 group">
                <div className="w-12 h-12 rounded-full border-2 border-cyan-500 flex items-center justify-center group-hover:bg-cyan-500 transition-all">
                  <span className="text-cyan-500 group-hover:text-white ml-1">
                    ▶
                  </span>
                </div>
                <span className="font-bold text-sm uppercase tracking-wider">
                  Watch Support
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
