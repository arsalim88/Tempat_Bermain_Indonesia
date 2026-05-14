const Career = () => {
  const jobs = [
    { role: "3D Generalist", type: "Full-time", loc: "Remote" },
    { role: "React Developer", type: "Contract", loc: "Remote" },
    { role: "Story Writer", type: "Freelance", loc: "Remote" },
  ];

  return (
    <section id="career" className="py-24 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-cyan-400 font-bold tracking-widest uppercase mb-4">
          Join Our Team
        </h2>
        <h3 className="text-4xl font-bold mb-12">
          Bangun <span className="text-cyan-400">Karier</span> Bersama Kami
        </h3>

        <div className="max-w-3xl mx-auto space-y-4 text-left">
          {jobs.map((job, i) => (
            <div
              key={i}
              className="group bg-slate-950 p-6 rounded-2xl border border-slate-800 hover:border-cyan-500 transition-all flex justify-between items-center"
            >
              <div>
                <h4 className="text-xl font-bold group-hover:text-cyan-400">
                  {job.role}
                </h4>
                <p className="text-sm text-slate-500">
                  {job.type} • {job.loc}
                </p>
              </div>
              <button className="bg-slate-800 hover:bg-cyan-500 px-6 py-2 rounded-full text-sm font-bold transition-all">
                Apply
              </button>
            </div>
          ))}
        </div>

        <p className="mt-12 text-slate-500">
          Belum menemukan posisi yang pas? Kirim portofolio Anda ke{" "}
          <span className="text-cyan-400 italic">career@tempatbermain.id</span>
        </p>
      </div>
    </section>
  );
};

export default Career;
