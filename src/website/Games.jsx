import React from "react";

const Games = () => {
  const gameList = [
    {
      title: "Misteri Atlantis",
      desc: "Jelajahi reruntuhan peradaban yang hilang di bawah samudera terdalam.",
      tag: "Adventure",
      img: "/hero1.jpg", // Ganti dengan gambar game Anda
    },
    {
      title: "Stonehenge Guardian",
      desc: "Ungkap rahasia kuno dan lindungi situs megalitikum dari ancaman asing.",
      tag: "Mystery",
      img: "/hero1.jpg",
    },
    {
      title: "Deep Sea Exploration",
      desc: "Simulasi penjelajahan laut dalam untuk menemukan spesies yang belum terjamah.",
      tag: "Simulation",
      img: "/hero1.jpg",
    },
  ];

  return (
    <section className="py-24 bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="text-cyan-400 font-bold tracking-widest uppercase mb-4 flex items-center gap-2">
              <span className="w-8 h-[2px] bg-cyan-400"></span> Portfolio
            </h2>
            <h3 className="text-4xl font-bold">
              Featured <span className="text-cyan-400">Games</span>
            </h3>
          </div>
          <button className="text-cyan-400 font-bold border-b-2 border-cyan-400 hover:text-white hover:border-white transition-all pb-1 uppercase tracking-wider text-sm">
            View All Projects
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {gameList.map((game, index) => (
            <div
              key={index}
              className="group relative bg-slate-900 rounded-3xl overflow-hidden border border-slate-800 transition-all hover:border-cyan-500/50"
            >
              {/* Thumbnail Container */}
              <div className="aspect-[4/5] overflow-hidden relative">
                <img
                  src={game.img}
                  alt={game.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-2"
                />
                {/* Overlay saat Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity"></div>

                {/* Tag */}
                <div className="absolute top-4 left-4 bg-cyan-500 text-white text-[10px] font-black uppercase px-3 py-1 rounded-full tracking-widest">
                  {game.tag}
                </div>
              </div>

              {/* Info Game */}
              <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform">
                <h4 className="text-2xl font-bold mb-2 group-hover:text-cyan-400 transition-colors">
                  {game.title}
                </h4>
                <p className="text-slate-400 text-sm line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  {game.desc}
                </p>
                <button className="mt-6 w-full py-3 bg-white text-black font-black uppercase text-xs rounded-xl opacity-0 group-hover:opacity-100 transition-all hover:bg-cyan-400">
                  Play Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Games;
