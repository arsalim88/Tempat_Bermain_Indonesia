const Studio = () => {
  return (
    <section id="studio" className="py-24 bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Grid Container */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Sisi Kiri: Gambar (Pindah ke atas/awal) */}
          <div className="rounded-3xl overflow-hidden shadow-2xl border border-slate-800 order-2 lg:order-1">
            <img
              src="/studio.jpg"
              alt="Studio"
              className="w-full h-64 lg:h-full object-cover opacity-80 hover:opacity-100 transition-opacity"
            />
          </div>

          {/* Sisi Kanan: Teks */}
          <div className="order-1 lg:order-2">
            <h2 className="text-cyan-400 font-bold tracking-widest uppercase mb-4">
              Inside the Studio
            </h2>
            <h3 className="text-4xl font-bold mb-6">
              Tempat Ide <span className="text-cyan-400">Menjadi Nyata.</span>
            </h3>
            <p className="text-slate-400 leading-relaxed mb-6">
              Studio kami bukan sekadar kantor, tapi laboratorium kreatif. Di
              sini, teknologi informasi bertemu dengan seni visual untuk
              menciptakan narasi yang mendalam.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="p-4 bg-slate-900 rounded-2xl border-l-4 border-cyan-500">
                <h4 className="font-bold text-xl">Inovatif</h4>
                <p className="text-xs text-slate-500">
                  Selalu menggunakan teknologi terbaru.
                </p>
              </div>
              <div className="p-4 bg-slate-900 rounded-2xl border-l-4 border-cyan-500">
                <h4 className="font-bold text-xl">Kolaboratif</h4>
                <p className="text-xs text-slate-500">
                  Bekerja bersama untuk hasil terbaik.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Studio;
