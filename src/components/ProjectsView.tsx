import { useState, useEffect, useRef } from "react";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, Wrench, CheckCircle2, AlertTriangle, MessageSquare, ShieldCheck, HelpCircle } from "lucide-react";
import { PROJECTS_DATA } from "../data/mockData";
import { ProjectData } from "../types";
import BeforeAfterSlider from "./BeforeAfterSlider";
import OptimizedImage from "./OptimizedImage";

// Dedicated Gallery Carousel component for resetting logic
interface ProjectCarouselProps {
  gallery: string[];
}

function ProjectCarousel({ gallery }: ProjectCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const resetTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    timerRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % gallery.length);
    }, 3000);
  };

  useEffect(() => {
    resetTimer();
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [activeIndex, gallery]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + gallery.length) % gallery.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % gallery.length);
  };

  return (
    <div className="flex flex-col space-y-3 w-full" id={`carousel-${gallery[0].slice(-10)}`}>
      <span className="text-xs font-mono text-zinc-400 select-none block uppercase tracking-wider">
        Galeri Detail Proyek (Pengerjaan Kamar & Interior)
      </span>
      
      {/* Outer Display Container */}
      <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-zinc-900 border border-zinc-800 shadow-lg">
        <OptimizedImage
          src={gallery[activeIndex]}
          alt={`Gallery detail ${activeIndex + 1}`}
          aspectRatioClassName="w-full h-full"
          className="w-full h-full object-cover transition-all duration-500 ease-in-out"
        />
        {/* Caption layer */}
        <div className="absolute bottom-3 left-3 bg-zinc-950/80 backdrop-blur-sm shadow px-2 py-1 text-[10px] font-mono rounded text-zinc-400">
          Foto Detail {activeIndex + 1} dari {gallery.length}
        </div>
      </div>

      {/* Controller Buttons - Permanently Below the Image (Not hover-needed!) */}
      <div className="flex justify-between items-center bg-zinc-900/50 p-2.5 rounded-lg border border-zinc-850">
        <button
          onClick={handlePrev}
          type="button"
          className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 active:bg-zinc-900 text-zinc-200 hover:text-white rounded-md text-xs font-bold font-mono transition-colors flex items-center gap-1 cursor-pointer select-none"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> PREV
        </button>
        
        <div className="flex gap-1.5 justify-center">
          {gallery.map((_, dotIdx) => (
            <button
              key={dotIdx}
              onClick={() => setActiveIndex(dotIdx)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${activeIndex === dotIdx ? "bg-orange-500 w-5" : "bg-zinc-700 hover:bg-zinc-600"}`}
              aria-label={`Pilih slide ke-${dotIdx + 1}`}
            />
          ))}
        </div>

        <button
          onClick={handleNext}
          type="button"
          className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 active:bg-zinc-900 text-zinc-200 hover:text-white rounded-md text-xs font-bold font-mono transition-colors flex items-center gap-1 cursor-pointer select-none"
        >
          NEXT <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

interface ProjectsViewProps {
  setTab: (tab: string) => void;
}

export default function ProjectsView({ setTab }: ProjectsViewProps) {
  return (
    <div className="w-full min-h-screen bg-zinc-950 text-white font-sans flex flex-col">
      
      {/* 1. Header with Full Orange Background with decorative blur effect */}
      <header className="relative w-full py-16 px-4 overflow-hidden bg-orange-600 border-b border-orange-500 shadow-xl" id="projects-header">
        {/* Decorative blur elements for premium architectural feel */}
        <div className="absolute -left-20 -top-20 w-80 h-80 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute right-0 bottom-0 w-96 h-96 bg-zinc-950/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-6xl mx-auto text-center space-y-4">
          <span className="text-xs font-mono text-white/80 font-bold uppercase tracking-widest block bg-white/10 px-3 py-1 rounded-full w-fit mx-auto">
            PORTOFILO UTAMA
          </span>
          <h1 className="text-3xl md:text-5xl font-black uppercase text-white tracking-wider">
            DAFTAR PROYEK KONSTRUKSI
          </h1>
          <p className="text-xs md:text-sm text-orange-50 font-light max-w-2xl mx-auto italic leading-relaxed">
            Menghadirkan bukti nyata dari dedikasi, material terpilih, dan pengawasan ketat. Hasil renovasi total dan pembangunan rumah baru bergaransi resmi di Tangerang Selatan.
          </p>
        </div>
      </header>

      {/* 2. Projects List */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-20 flex-grow space-y-32">
        {PROJECTS_DATA.map((project: ProjectData, index: number) => {
          const isEven = index % 2 === 0;

          return (
            <div
              key={project.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
              id={`project-card-${project.id}`}
            >
              {/* Desktop layout: Left is Info, Right is Visual */}
              {/* If we strictly follow Indonesian prompt: "tata letak: Info Proyek (Kiri/Desktop) dan Visual (Kanan/Desktop). Jika di mobile tata letak vertikal saja." */}
              {/* If we always enforce Left Info, Right Visual, it makes the code even cleaner and strictly compliant. */}
              
              {/* Info Proyek Section */}
              <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono bg-orange-500/10 text-orange-500 font-bold uppercase tracking-widest px-3 py-1 rounded border border-orange-500/15">
                    SPEK PREMIUM
                  </span>
                  <span className="text-xs font-mono text-zinc-500">
                    {project.timeline}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl md:text-2xl font-black uppercase text-white tracking-wide">
                    {project.title}
                  </h3>
                  <p className="text-xs text-orange-500 font-mono tracking-wider uppercase mt-1">
                    Lokasi: {project.location}
                  </p>
                </div>

                {/* Challenges Block (with miring/italic short desc) */}
                <div className="bg-zinc-900 border border-zinc-850 p-5 rounded-xl space-y-2">
                  <h4 className="text-xs font-mono font-bold text-red-400 uppercase tracking-wider flex items-center gap-2 mb-1">
                    <AlertTriangle className="w-4 h-4" /> KONDISI / TANTANGAN PROYEK:
                  </h4>
                  <p className="text-xs md:text-sm text-zinc-400 leading-relaxed italic font-light">
                    "{project.challenges}"
                  </p>
                </div>

                {/* Solutions Block (with miring/italic short desc) */}
                <div className="bg-zinc-900 border border-zinc-850 p-5 rounded-xl space-y-2">
                  <h4 className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-2 mb-1">
                    <CheckCircle2 className="w-4 h-4" /> SOLUSI DARI TIM KAMI:
                  </h4>
                  <p className="text-xs md:text-sm text-zinc-300 leading-relaxed italic font-light">
                    "{project.solutions}"
                  </p>
                </div>

                <div className="border-t border-zinc-850 pt-4">
                  <div className="flex gap-4 items-center">
                    <div className="flex items-center gap-1.5 text-xs text-zinc-500 font-mono">
                      <ShieldCheck className="w-4 h-4 text-orange-500" /> Garansi Struktur Resmi
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-zinc-500 font-mono">
                      <Wrench className="w-4 h-4 text-orange-500" /> Material Standard SNI
                    </div>
                  </div>
                </div>
              </div>

              {/* Visual Proyek Section: Before-After Slider on Top, Gallery slide below */}
              <div className="lg:col-span-7 flex flex-col space-y-8">
                {/* 1. Before After Slider */}
                <BeforeAfterSlider
                  beforeImg={project.beforeImg}
                  afterImg={project.afterImg}
                  title="Perbandingan Sebelum & Sesudah Fasad"
                />

                {/* 2. Auto-Slide Gallery Carousel */}
                <ProjectCarousel gallery={project.gallery} />
              </div>

            </div>
          );
        })}
      </main>

      {/* 3. Bottom CTA */}
      <section className="py-20 bg-zinc-900 border-t border-zinc-850 text-center" id="projects-bottom-cta">
        <div className="max-w-4xl mx-auto px-4 space-y-6">
          <span className="text-xs font-mono text-orange-500 font-bold uppercase tracking-widest block">
            GILIRAN RUMAH ANDA BERIKUTNYA
          </span>
          <h2 className="text-2xl md:text-3xl font-black uppercase text-white tracking-wider">
            MULAI ESTIMASI PEMBANGUNAN SEKARANG
          </h2>
          <p className="text-xs md:text-sm text-zinc-400 max-w-xl mx-auto leading-relaxed">
            Ingin melakukan perbandingan spek material untuk mendapatkan efisiensi anggaran? Hubungi WhatsApp kami sekarang untuk penjadwalan survei tanpa biaya.
          </p>
          <div className="pt-4 flex justify-center gap-4">
            <a
              href="https://wa.me/6281296625275?text=Halo%20Jasa%20Renovasi%20Rumah%20%26%20Borong%20Bangunan%2C%20saya%20tertarik%20dengan%20proyek%20portfolio%20Anda."
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 bg-orange-600 hover:bg-orange-500 active:bg-orange-700 text-white rounded-xl font-bold text-xs uppercase tracking-wider font-mono transition-shadow hover:shadow-[0_4px_20px_rgba(234,88,12,0.35)] cursor-pointer"
            >
              Survei Lokasi Premium Gratis
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
