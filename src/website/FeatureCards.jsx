import React from "react";

const FeatureCards = () => {
  const stats = [
    {
      title: "Active Players",
      value: "1M+",
      desc: "Pemain aktif yang menikmati ekosistem game ceria dan aman setiap bulannya.",
      icon: "👥",
    },
    {
      title: "Games Released",
      desc: "Koleksi judul game inovatif yang telah kami luncurkan di berbagai platform.",
      value: "15+",
      icon: "🎮",
    },
    {
      title: "Positive Reviews",
      desc: "Tingkat kepuasan pengguna terhadap kualitas dan kreativitas konten kami.",
      value: "98%",
      icon: "🌟",
    },
  ];

  return (
    <div className="relative z-30 -mt-20 max-w-7xl mx-auto px-6">
      <div className="grid md:grid-cols-3 gap-6">
        {stats.map((item, index) => (
          <div
            key={index}
            className="bg-slate-900 border border-slate-800 rounded-lg shadow-2xl overflow-hidden flex flex-col p-6 transition-all hover:border-cyan-500/50 hover:-translate-y-2 group"
          >
            <div className="flex items-center gap-4 mb-4">
              {/* Box Icon dengan tema Cyan */}
              <div className="bg-cyan-500 text-white w-14 h-14 flex items-center justify-center text-2xl rounded-md shrink-0 shadow-[0_0_15px_rgba(6,182,212,0.4)]">
                {item.icon}
              </div>
              <div>
                <div className="text-2xl font-black text-cyan-400 leading-none">
                  {item.value}
                </div>
                <h3 className="text-white font-bold text-sm uppercase tracking-wider mt-1">
                  {item.title}
                </h3>
              </div>
            </div>

            <p className="text-slate-400 text-sm mb-6 leading-relaxed">
              {item.desc}
            </p>

            <div className="mt-auto h-1 w-12 bg-cyan-500 rounded-full group-hover:w-full transition-all duration-500"></div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeatureCards;
