import React from "react";

const Services = () => {
  const services = [
    {
      title: "Game Development",
      desc: "Membangun game interaktif dari konsep hingga rilis dengan mekanik yang seru dan aman.",
      icon: "🎮",
    },
    {
      title: "3D Graphic Design",
      desc: "Visualisasi produk dan aset 3D berkualitas tinggi dengan tekstur realistis.",
      icon: "🎨",
    },
    {
      title: "Web Development",
      desc: "Pembuatan website modern dan responsif menggunakan teknologi Next.js dan React.",
      icon: "💻",
    },
  ];

  return (
    <section className="py-24 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-cyan-400 font-bold tracking-widest uppercase mb-4">
            Our Expertise
          </h2>
          <h3 className="text-4xl font-bold">
            Layanan Yang Kami <span className="text-cyan-400">Tawarkan</span>
          </h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="p-10 rounded-3xl bg-slate-950 border border-slate-800 hover:border-cyan-500/50 transition-all group"
            >
              <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300 inline-block">
                {service.icon}
              </div>
              <h4 className="text-2xl font-bold mb-4 group-hover:text-cyan-400 transition-colors">
                {service.title}
              </h4>
              <p className="text-slate-400 leading-relaxed italic">
                "{service.desc}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
