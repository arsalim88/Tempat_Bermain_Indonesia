import React from "react";

const Contact = () => {
  return (
    <section className="py-24 bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Sisi Kiri: Info Kontak */}
          <div>
            <h2 className="text-cyan-400 font-bold tracking-widest uppercase mb-4">
              Contact Us
            </h2>
            <h3 className="text-4xl font-bold mb-6">
              Mari Bangun <span className="text-cyan-400">Masa Depan</span>{" "}
              Digital Bersama.
            </h3>
            <p className="text-slate-400 mb-8">
              Punya ide game yang seru atau butuh bantuan untuk visualisasi 3D?
              Kami siap membantu mewujudkannya.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-cyan-500/10 rounded-full flex items-center justify-center text-cyan-400 text-xl">
                  📍
                </div>
                <div>
                  <h4 className="font-bold">Lokasi</h4>
                  <p className="text-slate-500 text-sm">Indonesia</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-cyan-500/10 rounded-full flex items-center justify-center text-cyan-400 text-xl">
                  📧
                </div>
                <div>
                  <h4 className="font-bold">Email</h4>
                  <p className="text-slate-500 text-sm">
                    hello@tempatbermain.id
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Sisi Kanan: Form */}
          <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800">
            <form className="space-y-4">
              <input
                type="text"
                placeholder="Nama Lengkap"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 focus:border-cyan-500 outline-none transition-all"
              />
              <input
                type="email"
                placeholder="Email Address"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 focus:border-cyan-500 outline-none transition-all"
              />
              <textarea
                placeholder="Pesan Anda"
                rows="4"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 focus:border-cyan-500 outline-none transition-all"
              ></textarea>
              <button className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-cyan-500/20">
                Kirim Pesan Sekarang
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
