import React from "react";

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-white border-t border-slate-900 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          {/* Kolom 1: Branding */}
          <div className="col-span-1 md:col-span-1">
            <h4 className="text-2xl font-bold mb-6">
              PT Tempat <span className="text-cyan-400">Bermain</span> Indonesia
            </h4>
            <p className="text-slate-400 text-sm leading-relaxed">
              Studio kreatif yang berfokus pada pengembangan game, desain 3D,
              dan inovasi teknologi informasi untuk menciptakan pengalaman
              digital yang ceria dan aman.
            </p>
          </div>

          {/* Kolom 2: Quick Links */}
          <div>
            <h5 className="font-bold mb-6 uppercase tracking-widest text-sm text-cyan-400">
              Navigasi
            </h5>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  Tentang Kami
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="hover:text-white transition-colors"
                >
                  Layanan
                </a>
              </li>
              <li>
                <a
                  href="#portfolio"
                  className="hover:text-white transition-colors"
                >
                  Portfolio
                </a>
              </li>
              <li>
                <a
                  href="#career"
                  className="hover:text-white transition-colors"
                >
                  Karier
                </a>
              </li>
            </ul>
          </div>

          {/* Kolom 3: Social Media (Digital Laboratory) */}
          <div>
            <h5 className="font-bold mb-6 uppercase tracking-widest text-sm text-cyan-400">
              Ikuti Kami
            </h5>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  YouTube - Digital Laboratory
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Instagram
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  TikTok
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>

          {/* Kolom 4: Kontak */}
          <div>
            <h5 className="font-bold mb-6 uppercase tracking-widest text-sm text-cyan-400">
              Kontak
            </h5>
            <p className="text-slate-400 text-sm mb-2">Indonesia</p>
            <p className="text-slate-400 text-sm italic">
              hello@tempatbermain.id
            </p>
          </div>
        </div>

        {/* Baris Bawah: Copyright */}
        <div className="pt-8 border-t border-slate-900 text-center">
          <p className="text-slate-500 text-xs">
            © 2026 PT Tempat Bermain Indonesia. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
