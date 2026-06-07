import { motion } from "motion/react";
import { Home, Hammer, DraftingCompass, HardHat, Check, ArrowRight, ShieldAlert, Award, AlertCircle } from "lucide-react";
import { SERVICES_DATA } from "../data/mockData";
import { ServiceData } from "../types";
import OptimizedImage from "./OptimizedImage";

interface ServicesViewProps {
  setTab: (tab: string) => void;
}

export default function ServicesView({ setTab }: ServicesViewProps) {
  // Map icon names to Lucide icons
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Home":
        return <Home className="w-8 h-8 text-orange-500" />;
      case "Hammer":
        return <Hammer className="w-8 h-8 text-orange-500" />;
      case "DraftingCompass":
        return <DraftingCompass className="w-8 h-8 text-orange-500" />;
      case "HardHat":
        return <HardHat className="w-8 h-8 text-orange-500" />;
      default:
        return <Award className="w-8 h-8 text-orange-500" />;
    }
  };

  return (
    <div className="w-full min-h-screen bg-zinc-950 text-white font-sans flex flex-col">
      
      {/* Header Banner */}
      <header className="relative w-full py-16 px-4 overflow-hidden border-b border-zinc-900" id="services-header">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(234,88,12,0.15),transparent)]" />
        <div className="relative z-10 max-w-6xl mx-auto text-center space-y-4">
          <span className="text-xs font-mono text-orange-500 font-bold uppercase tracking-widest block">
            LAYANAN SPESIALIS
          </span>
          <h1 className="text-3xl md:text-5xl font-black uppercase text-white tracking-wider">
            APA YANG KAMI KERJAKAN
          </h1>
          <p className="text-xs md:text-sm text-zinc-400 max-w-xl mx-auto leading-relaxed">
            Menghadirkan rangkaian layanan konstruksi terintegrasi dari tahap pra-rencana (gambar 3D & RAB) hingga serah terima kunci bangunan bergaransi resmi.
          </p>
        </div>
      </header>

      {/* Services Grid (2 Columns as requested: Gunakan layout grid 2 kolom dengan shadow besar saat kartu layanan di-hover) */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-20 flex-grow">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {SERVICES_DATA.map((service: ServiceData, idx: number) => {
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group bg-zinc-900 rounded-2xl border border-zinc-850 overflow-hidden hover:border-orange-500/40 transition-all duration-300 hover:shadow-[0_20px_50px_rgba(234,88,12,0.12)] flex flex-col justify-between"
                id={`service-card-${service.id}`}
              >
                <div>
                  {/* Hero image for support */}
                  <div className="relative aspect-[16/9] w-full overflow-hidden">
                    <OptimizedImage
                      src={service.image}
                      alt={service.title}
                      aspectRatioClassName="w-full h-full"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent opacity-80" />
                  </div>

                  <div className="p-6 md:p-8 space-y-4">
                    {/* Icon + Title */}
                    <div className="flex items-center gap-4 border-b border-zinc-850 pb-4">
                      <div className="w-14 h-14 rounded-xl bg-orange-600/10 flex items-center justify-center">
                        {getIcon(service.iconName)}
                      </div>
                      <div>
                        <h3 className="text-lg md:text-xl font-extrabold uppercase text-white tracking-wide group-hover:text-orange-500 transition-colors duration-200">
                          {service.title}
                        </h3>
                        <p className="text-[10px] text-orange-500 font-mono tracking-wider uppercase mt-0.5">
                          Spesialisasi Konstruksi Tangsel
                        </p>
                      </div>
                    </div>

                    <p className="text-xs md:text-sm text-zinc-400 leading-relaxed font-light">
                      {service.description}
                    </p>

                    {/* Bullet Points */}
                    <div className="space-y-2 pt-2">
                      <span className="text-[10px] font-mono tracking-wider text-orange-500 uppercase block mb-1">
                        Cakupan Pekerjaan Detil:
                      </span>
                      {service.features.map((feature, fIdx) => (
                        <div key={fIdx} className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                          <span className="text-xs text-zinc-300 leading-relaxed font-sans">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-6 md:p-8 pt-0 mt-4">
                  <a
                    href={`https://wa.me/6281296625275?text=Halo%20Jasa%20Renovasi%20Rumah%20%26%20Borong%20Bangunan%2C%20saya%20tertarik%20dengan%20layanan%20${encodeURIComponent(service.title)}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 bg-zinc-950 group-hover:bg-orange-600 border border-zinc-800 group-hover:border-orange-500 text-zinc-300 group-hover:text-white rounded-xl text-xs font-bold uppercase tracking-wider text-center transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    Konsultasi Detail Layanan Ini
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </main>

      {/* Quality Guarantees Area */}
      <section className="py-20 bg-zinc-900/50 border-t border-zinc-900" id="services-guarantee">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-zinc-950 p-6 rounded-xl border border-zinc-850 flex flex-col justify-between space-y-4">
            <h4 className="font-extrabold text-sm text-white uppercase tracking-wider">01. PENYUSUNAN RAB ACCURATE</h4>
            <p className="text-xs text-zinc-400 leading-relaxed font-light">
              Kami menyusun Detail BoQ per meter kubik, luas bidang, dan satuan titik lampu untuk mentransparansi seluruh muatan kerja tanpa ada biaya siluman tidak terjelaskan.
            </p>
          </div>
          <div className="bg-zinc-950 p-6 rounded-xl border border-zinc-850 flex flex-col justify-between space-y-4">
            <h4 className="font-extrabold text-sm text-white uppercase tracking-wider">02. PENYELENGGARAAN SPK RESMI</h4>
            <p className="text-xs text-zinc-400 leading-relaxed font-light">
              Setiap proyek dilindungi SPK (Surat Perjanjian Kerja) ber-materai resmi yang mengunci spesifikasi merek material pilihan serta komitmen tenggat waktu pengerjaan di lapangan.
            </p>
          </div>
          <div className="bg-zinc-950 p-6 rounded-xl border border-zinc-850 flex flex-col justify-between space-y-4">
            <h4 className="font-extrabold text-sm text-white uppercase tracking-wider">03. PEMELIHAAN STRUKTURAL</h4>
            <p className="text-xs text-zinc-400 leading-relaxed font-light">
              Masa retensi jaminan mutlak kami berikan hingga 1 tahun pasca serah kunci langsung demi memproteksi kemungkinan kebocoran atap saat pergantian musim hujan tropis.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}
