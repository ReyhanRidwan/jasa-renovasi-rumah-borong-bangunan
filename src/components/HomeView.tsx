import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Hammer, HardHat, Home, DraftingCompass, ArrowRight, Quote, Star, Wrench, ShieldCheck, Clock, CheckCircle2 } from "lucide-react";
import { IMAGES } from "../constants/images";
import { SERVICES_DATA, TESTIMONIALS_DATA } from "../data/mockData";
import OptimizedImage from "./OptimizedImage";
import BeforeAfterSlider from "./BeforeAfterSlider";
import CostCalculator from "./CostCalculator";

interface HomeViewProps {
  setTab: (tab: string) => void;
}

export default function HomeView({ setTab }: HomeViewProps) {
  // Hero Auto-Fade logic
  const [activeSlide, setActiveSlide] = useState(0);
  const slides = [IMAGES.heroSlide1, IMAGES.heroSlide2];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev === 0 ? 1 : 0));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // Map icon names to Lucide icons
  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case "Home":
        return <Home className="w-6 h-6" />;
      case "Hammer":
        return <Hammer className="w-6 h-6" />;
      case "DraftingCompass":
        return <DraftingCompass className="w-6 h-6" />;
      case "HardHat":
        return <HardHat className="w-6 h-6" />;
      default:
        return <Wrench className="w-6 h-6" />;
    }
  };

  return (
    <div className="flex flex-col w-full text-white bg-zinc-950 font-sans">
      
      {/* SECTION 1: HERO SECTION - Smooth fade background slides with rich overlays */}
      <section className="relative w-full h-[90vh] md:h-[85vh] flex items-center justify-center overflow-hidden" id="hero-section">
        {/* Absolute Background Slides (AUTOPLAY FADE) */}
        <div className="absolute inset-0 z-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="absolute inset-0 w-full h-full"
            >
              <img
                src={slides[activeSlide]}
                alt={`Slide ${activeSlide + 1}`}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </AnimatePresence>
          {/* Deep dark semi-transparent overlay to ensure extreme contrast */}
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/70 to-zinc-950/80" />
        </div>

        {/* Hero Content (Tidy and Centered) */}
        <div className="relative z-10 w-full max-w-4xl mx-auto px-4 text-center flex flex-col items-center justify-center space-y-6">
          {/* Upper Badge (Pill Translucent) */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center px-4 py-1.5 rounded-full bg-zinc-900/85 backdrop-blur-md border border-zinc-700/50 shadow-lg text-[10px] md:text-xs font-semibold uppercase tracking-widest text-orange-500"
          >
            <ShieldCheck className="w-3.5 h-3.5 mr-1.5 inline-block text-orange-500" />
            KOKOH, PRESISI, DAN DIBANGUN UNTUK GENERASI.
          </motion.div>

          {/* Main Title (Size Medium Text-xl to 4-xl) */}
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="text-2xl md:text-3xl lg:text-4xl font-black uppercase text-white tracking-tight leading-tight max-w-3xl"
          >
            "Wujudkan Rumah Impian Anda dari Nol Hingga Sempurna."
          </motion.h1>

          {/* Sub-description (Small & Muted, Italic) */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="text-zinc-400 text-xs md:text-sm italic leading-relaxed max-w-2xl font-light text-center"
          >
            “Kami percaya struktur yang kuat berawal dari perencanaan yang matang. Dari bangun baru hingga renovasi total, kami hadir memastikan setiap sudut hunian Anda kokoh, fungsional, dan bernilai tinggi.”
          </motion.p>

          {/* CTA Button (Capsule Oval with border gold hover activation) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="pt-4"
          >
            <button
              onClick={() => setTab("Contact")}
              className="px-8 py-3.5 rounded-full border border-white text-white font-bold text-sm tracking-widest uppercase transition-all duration-300 hover:border-orange-500 hover:text-orange-500 hover:shadow-[0_0_15px_rgba(234,88,12,0.3)] bg-transparent flex items-center gap-2 group cursor-pointer"
            >
              Mulai Konsultasi Proyek
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2: VALUES DENSITY RIBBON */}
      <section className="bg-zinc-900 border-y border-zinc-800 py-6" id="values-ribbon">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div className="flex items-center justify-center gap-3 p-2">
            <ShieldCheck className="w-7 h-7 text-orange-500" />
            <div className="text-left">
              <h4 className="text-xs font-bold uppercase tracking-wider font-mono">Garansi 1 Tahun</h4>
              <p className="text-[11px] text-zinc-400">Jaminan mutu material & pemeliharaan bangunan</p>
            </div>
          </div>
          <div className="flex items-center justify-center gap-3 p-2 border-y md:border-y-0 md:border-x border-zinc-805">
            <Clock className="w-7 h-7 text-orange-500" />
            <div className="text-left">
              <h4 className="text-xs font-bold uppercase tracking-wider font-mono">Pengerjaan Tepat Waktu</h4>
              <p className="text-[11px] text-zinc-400">Pasti sesuai jadwal gantt-chart terlampir</p>
            </div>
          </div>
          <div className="flex items-center justify-center gap-3 p-2">
            <Star className="w-7 h-7 text-orange-500" />
            <div className="text-left">
              <h4 className="text-xs font-bold uppercase tracking-wider font-mono">Spek SNI Berkualitas</h4>
              <p className="text-[11px] text-zinc-400">Tanpa substitusi bahan sengketa murah</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: SERVICE HIGHLIGHTS (Grid 4 Kolom) */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6" id="service-highlight">
        <div className="text-center mb-12">
          <span className="text-xs font-mono text-orange-500 font-bold uppercase tracking-widest block mb-2">LAYANAN UNGGULAN KAMI</span>
          <h2 className="text-2xl md:text-3xl font-black uppercase text-white tracking-wider">SOLUSI KONSTRUKSI TERBAIK</h2>
          <div className="w-16 h-1 bg-orange-600 mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES_DATA.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              onClick={() => setTab("Services")}
              className="group bg-zinc-900 border border-zinc-850 hover:border-orange-500/50 rounded-xl p-5 hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)] transition-all duration-300 flex flex-col justify-between cursor-pointer hover:-translate-y-1"
            >
              <div>
                <div className="w-12 h-12 rounded-lg bg-orange-600/10 text-orange-500 flex items-center justify-center mb-4 group-hover:bg-orange-600 group-hover:text-white transition-all duration-300">
                  {getIconComponent(service.iconName)}
                </div>
                <h3 className="text-base font-bold text-white mb-2 uppercase tracking-wide group-hover:text-orange-500 transition-colors duration-200">
                  {service.title}
                </h3>
                <p className="text-xs text-zinc-400 leading-relaxed line-clamp-3">
                  {service.description}
                </p>
              </div>

              <div className="mt-5 flex items-center text-xs text-orange-500 font-bold group-hover:translate-x-1 transition-transform font-mono tracking-wider gap-1">
                SELENGKAPNYA <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SECTION 4: BEFORE-AFTER INTERACTIVE SHOWCASE (Dengan Shortcut Projects) */}
      <section className="py-20 bg-zinc-900/50 border-y border-zinc-900" id="project-shortcut">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left side text info */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-mono text-orange-500 font-bold uppercase tracking-widest block">TRANSFORMASI NYATA</span>
              <h2 className="text-2xl md:text-3xl font-black uppercase text-white tracking-tight leading-tight">
                BUKTI NYATA KUALITAS PEKERJAAN KAMI
              </h2>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Kami bangga menyajikan perbedaan dramatis pengerjaan konstruksi kami. Gambar di samping menunjukkan salah satu proyek pemugaran renovasi fasad dan penataan tata ruang modern di Tangerang Selatan dari kondisi terbengkalai hingga mewah estetik.
              </p>
              <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800/80 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                <p className="text-xs text-zinc-300 leading-relaxed font-light">
                  Mulai dari perencanaan semen basah hingga pemilihan keramik granit kilap, pengerjaan kami diawasi berkala memastikan kesesuaian gambar arsitek.
                </p>
              </div>
              <div className="pt-2">
                <button
                  onClick={() => setTab("Projects")}
                  className="inline-flex items-center gap-2 bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs uppercase tracking-wider py-3 px-6 rounded-lg shadow-lg hover:shadow-orange-700/20 transition-all duration-200 cursor-pointer"
                >
                  Lihat Semua Proyek
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right side before after slider */}
            <div className="lg:col-span-7">
              <BeforeAfterSlider
                beforeImg={IMAGES.homeBefore}
                afterImg={IMAGES.homeAfter}
                title="CONTOH PROYEK SEBELUM & SESUDAH"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: ESTIMASI BIAYA (RAB KASAR CALCULATOR) */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6" id="rab-calculator-section">
        <div className="text-center mb-12">
          <span className="text-xs font-mono text-orange-500 font-bold uppercase tracking-widest block mb-2">SIMULASI ANGGARAN</span>
          <h2 className="text-2xl md:text-3xl font-black uppercase text-white tracking-wider">HITUNG RAB KASAR INSTAN</h2>
          <div className="w-16 h-1 bg-orange-600 mx-auto mt-4" />
          <p className="text-xs md:text-sm text-zinc-400 max-w-xl mx-auto mt-4 leading-relaxed">
            Dapatkan estimasi biaya pembangunan rumah m² kasar secara transparan berdasarkan luas bangunan dan kualitas bahan baku yang dikehendaki.
          </p>
        </div>

        <CostCalculator />
      </section>

      {/* SECTION 6: TESTIMONI PELANGGAN (Sampai 3 Vertikal di Mobile) */}
      <section className="py-20 bg-zinc-900/40 border-t border-zinc-900" id="home-testimonial">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <span className="text-xs font-mono text-orange-500 font-bold uppercase tracking-widest block mb-2">TESTIMONI REPUTASI</span>
            <h2 className="text-2xl md:text-3xl font-black uppercase text-white tracking-wider">APA KATA MEREKA</h2>
            <div className="w-16 h-1 bg-orange-600 mx-auto mt-4" />
          </div>

          {/* Testimonial container - stack vertically on mobile (specifically asked: testimonial sampai 3 vertikal di mobile) */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {TESTIMONIALS_DATA.map((testi, idx) => (
              <motion.div
                key={testi.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="bg-zinc-900 border border-zinc-850 p-6 rounded-xl flex flex-col justify-between shadow-lg relative overflow-hidden"
              >
                {/* Decorative quote icon */}
                <Quote className="absolute right-4 top-4 text-zinc-800/40 w-12 h-12 -z-0" />

                <div className="relative z-10">
                  {/* Stars indicators */}
                  <div className="flex gap-1 mb-4 text-amber-500">
                    {[...Array(testi.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                    ))}
                  </div>

                  <p className="text-xs md:text-sm text-zinc-300 leading-relaxed italic mb-4 font-light">
                    "{testi.content}"
                  </p>
                </div>

                <div className="border-t border-zinc-850 md:pt-4 pt-3 mt-4 flex justify-between items-center relative z-10">
                  <div>
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider">{testi.name}</h4>
                    <p className="text-[10px] text-zinc-500 font-mono mt-0.5">{testi.role}</p>
                  </div>
                  <span className="text-[10px] font-mono tracking-wider bg-orange-600/10 text-orange-500 px-2 py-0.5 rounded border border-orange-500/10">
                    {testi.projectType}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: HOME MINIMALIST FAQ ACCORDION LINK */}
      <section className="py-20 max-w-4xl mx-auto px-4" id="home-faq-shortcut">
        <div className="text-center mb-12">
          <span className="text-xs font-mono text-orange-500 font-bold uppercase tracking-widest block mb-2">PERTANYAAN POPULER</span>
          <h2 className="text-2xl md:text-3xl font-black uppercase text-white tracking-wider">FAQ SINGKAT</h2>
          <div className="w-16 h-1 bg-orange-600 mx-auto mt-4" />
        </div>

        <div className="space-y-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
            <h4 className="font-bold text-sm text-white uppercase tracking-wider mb-2">Bagaimana cara memulai konsultasi awal?</h4>
            <p className="text-xs text-zinc-400 leading-relaxed font-light">
              Sangat praktis! Cukup tekan tombol ikon WhatsApp kami atau isi formulir di halaman Kontak. Kami akan mengatur jadwal survei pengukuran lokasi secara gratis untuk menganalisa kebutuhan struktur Anda secara langsung.
            </p>
          </div>
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
            <h4 className="font-bold text-sm text-white uppercase tracking-wider mb-2">Apakah Jasa Borongan Konstruksi bergaransi resmi?</h4>
            <p className="text-xs text-zinc-400 leading-relaxed font-light">
              Tentu saja. Semua pekerjaan dengan kontrak All-In atau borongan material kami proteksi dengan Garansi Kerusakan Struktur dan Pemeliharaan resmi selama 1 tahun penuh tertulis di surat kontrak bersama.
            </p>
          </div>
        </div>

        <div className="text-center mt-8">
          <button
            onClick={() => setTab("FAQ")}
            className="text-xs font-mono font-bold text-orange-500 hover:text-orange-400 underline decoration-orange-500 tracking-wider flex items-center gap-1.5 mx-auto cursor-pointer"
          >
            LIHAT SEMUA FAQ KAMI <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>

      {/* SECTION 8: HOME CTA BANNER */}
      <section className="relative py-16 bg-gradient-to-r from-orange-600 to-orange-850 overflow-hidden border-t border-orange-500/20" id="home-cta-banner">
        {/* Decorative dynamic lights */}
        <div className="absolute right-0 top-0 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none -mr-32" />
        <div className="absolute left-0 bottom-0 w-96 h-96 bg-zinc-950/20 rounded-full blur-3xl pointer-events-none -ml-32" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center space-y-6">
          <h2 className="text-2xl md:text-3xl font-black uppercase text-white tracking-wider leading-tight">
            BERIKAN YANG TERBAIK UNTUK KELUARGA ANDA
          </h2>
          <p className="text-xs md:text-sm text-orange-100 max-w-2xl mx-auto leading-relaxed font-light">
            Jangan tunda pembangunan kembali ruko, kos-kosan, maupun rumah tinggal impian Anda. Diskusikan rencana rancang bangun Anda bersama kami hari ini secara gratis.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-2">
            <a
              href="https://wa.me/6281296625275?text=Halo%20Jasa%20Renovasi%20Rumah%20%26%20Borong%20Bangunan%2C%20saya%20ingin%20berkonsultasi%20mengenai%20rencana%20proyek%20survei%20gratis."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-3.5 bg-zinc-950 hover:bg-zinc-900 text-white rounded-full font-bold text-xs uppercase tracking-widest transition-all duration-200 outline outline-zinc-800 flex items-center justify-center gap-2 shadow-2xl cursor-pointer"
            >
              Hubungi via WhatsApp
            </a>
            <button
              onClick={() => setTab("Contact")}
              className="w-full sm:w-auto px-8 py-3.5 bg-white hover:bg-gray-100 text-orange-700 rounded-full font-bold text-xs uppercase tracking-widest transition-all duration-200 flex items-center justify-center gap-2 shadow-2xl cursor-pointer"
            >
              Isi Formulir Kontak
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
