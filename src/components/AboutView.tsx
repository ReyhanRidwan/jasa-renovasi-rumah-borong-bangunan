import { motion } from "motion/react";
import { Award, Compass, Eye, ShieldCheck, Target, Users, Wrench } from "lucide-react";
import { IMAGES } from "../constants/images";
import OptimizedImage from "./OptimizedImage";

export default function AboutView() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.25
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <div className="w-full min-h-screen bg-zinc-950 text-white font-sans flex flex-col">
      
      {/* Header Banner */}
      <header className="relative w-full py-16 px-4 overflow-hidden border-b border-zinc-900" id="about-header">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_-10%,rgba(234,88,12,0.12),transparent)]" />
        <div className="relative z-10 max-w-6xl mx-auto text-center space-y-4">
          <span className="text-xs font-mono text-orange-500 font-bold uppercase tracking-widest block">
            PROFIL PERUSAHAAN
          </span>
          <h1 className="text-3xl md:text-5xl font-black uppercase text-white tracking-wider">
            TENTANG KAMI
          </h1>
          <p className="text-xs md:text-sm text-zinc-400 max-w-xl mx-auto leading-relaxed">
            Menyatukan keahlian teknik sipil murni, arsitektur tropis modern, serta kepatuhan kerja lapang demi mewujudkan kokohnya rumah idaman keluarga Indonesia.
          </p>
        </div>
      </header>

      {/* Main Content Areas */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-20 flex-grow space-y-24">
        
        {/* Section 1: CEO & Founder Jasa Konstruksi (Ir. Hendra Wijaya) - Foto besar artistik, Kutipan inspiratif */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center" id="about-founder">
          {/* Big Artistic Photo */}
          <div className="lg:col-span-5 relative group">
            <div className="absolute -inset-1.5 bg-orange-600 rounded-2xl blur-lg opacity-25 group-hover:opacity-40 transition duration-300" />
            <div className="relative rounded-2xl overflow-hidden border border-zinc-800 shadow-2xl">
              <OptimizedImage
                src={IMAGES.about.founder}
                alt="Ir. Hendra Wijaya"
                aspectRatioClassName="aspect-[3/4]"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-80" />
              {/* Designer signature plate */}
              <div className="absolute bottom-5 left-5 right-5 bg-zinc-900/90 backdrop-blur-md p-4 rounded-xl border border-zinc-800">
                <p className="text-sm font-bold text-white uppercase tracking-wider">Ir. Hendra Wijaya</p>
                <p className="text-[10px] text-orange-500 font-mono uppercase mt-0.5">CEO & FOUNDER - LULUSAN TEKNIK SIPIL</p>
              </div>
            </div>
          </div>

          {/* Inspirational Quote and Details */}
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs font-mono text-orange-500 font-bold uppercase tracking-widest block">
              CATATAN PENDIRI / FOUNDER NOTE
            </span>
            <h2 className="text-2xl md:text-3xl font-black uppercase text-white tracking-tight leading-tight">
              "Kekokohan Bangunan Adalah Integritas Janji Kami."
            </h2>
            <div className="w-12 h-1 bg-orange-600" />
            
            <p className="text-xs md:text-sm text-zinc-400 leading-relaxed font-light">
              "Ketika kami merancang fondasi semen basah pertama kali untuk proyek di Tangerang Selatan bertahun-tahun lalu, misi kami sangat sederhana: memberikan keamanan mutlak bagi penghuni rumah. Kami menolak mengambil untung dengan mengurangi kualitas material tulangan besi atau mensubstitusi merek semen standar nasional."
            </p>
            <p className="text-xs md:text-sm text-zinc-400 leading-relaxed font-light">
              "Setiap garis arsitektur, sekrup rangka atap galvalum, dan nat granit lantai dipasang dengan ketaatan teknik sipil presisi kelas atas. Kami tidak sekedar mendirikan batu bata merah berderet, kami membangun warisan investasi generasi keluarga Anda."
            </p>

            <blockquote className="border-l-4 border-orange-500 bg-zinc-900 p-4 rounded-r-xl italic text-xs md:text-sm font-serif font-light text-zinc-300">
              "Rumah adalah muara dari seluruh keringat perjuangan hidup manusia. Mempercayakan pembangunannya kepada kami adalah amanah besar yang kami bayar lunas dengan pengerjaan yang jujur, kokoh, dan presisi."
              <cite className="block text-[10px] text-zinc-500 font-mono uppercase mt-2 not-italic">— Ir. Hendra Wijaya, CEO & Founder</cite>
            </blockquote>
          </div>
        </section>

        {/* Section 2: Visi & Misi dengan Animasi Cascading (Cascade Animations) */}
        <section className="py-16 border-y border-zinc-900 bg-zinc-900/20 rounded-3xl p-8 lg:p-12" id="about-vision-mission">
          <div className="text-center mb-12">
            <span className="text-xs font-mono text-orange-500 font-bold uppercase tracking-widest block mb-2">ARAH DAN NILAI</span>
            <h2 className="text-2xl md:text-3xl font-black uppercase text-white tracking-wider">VISI & MISI KITA</h2>
            <div className="w-16 h-1 bg-orange-600 mx-auto mt-4" />
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {/* Visi Block */}
            <motion.div
              variants={itemVariants}
              className="bg-zinc-950 border border-zinc-850 p-6 rounded-2xl space-y-4 shadow-xl hover:border-orange-500/25 transition-colors duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-orange-600/10 text-orange-500 flex items-center justify-center">
                <Eye className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-white uppercase tracking-wider">VISI UTAMA</h3>
              <p className="text-xs text-zinc-400 leading-relaxed font-light">
                Menjadi kontraktor spesialis bangun baru dan renovasi rumah tinggal dengan kredibilitas terbaik di wilayah Tangerang Selatan dan sekitarnya, yang dikenal luas karena kejujuran spesifikasi material, pengerjaan arsitektur modern yang presisi, dan komitmen masa garansi resmi tertulis.
              </p>
            </motion.div>

            {/* Misi Block with Cascade list items */}
            <motion.div
              variants={itemVariants}
              className="bg-zinc-950 border border-zinc-850 p-6 rounded-2xl space-y-4 shadow-xl hover:border-orange-500/25 transition-colors duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-orange-600/10 text-orange-500 flex items-center justify-center">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-white uppercase tracking-wider">MISI OPERASIONAL</h3>
              <ul className="space-y-3">
                {[
                  "Menyediakan sistem perhitungan RAB transparan tanpa rekayasa biaya tambahan (No Hidden Fees).",
                  "Menggunakan tukang bangunan profesional lokal berpengalaman yang diawasi langsung oleh Civil Engineer.",
                  "Hanya mengadopsi material berstandar SNI berkualitas tinggi demi pemeliharaan jangka panjang yang efektif.",
                  "Memberikan perlindungan pasca-konstruksi tertulis ber-materai resmi (Warranty Structural Assurance)."
                ].map((misiText, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-zinc-400 font-light leading-relaxed">
                    <span className="w-5 h-5 rounded-full bg-orange-600/25 text-orange-500 font-mono text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">{idx + 1}</span>
                    <span>{misiText}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        </section>

        {/* Section 3: Tim Konstruksi Profesional & Sertifikasi Lapangan */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center" id="about-team">
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs font-mono text-orange-500 font-bold uppercase tracking-widest block">
              TIM OPERASIONAL
            </span>
            <h2 className="text-2xl md:text-3xl font-black uppercase text-white tracking-tight leading-tight">
              TENAGA KERJA PROFESIOAL & AHLI SIPIL BER-SERTIFIKAT
            </h2>
            <p className="text-xs md:text-sm text-zinc-400 leading-relaxed font-light">
              Keberhasilan renovasi total didukung sepenuhnya oleh tim tukang batu, tukang besi, aplikator baja ringan, tukang plumbing, dan instalatur kelistrikan berpengalaman tinggi di Tangerang Selatan.
            </p>
            <p className="text-xs md:text-sm text-zinc-400 leading-relaxed font-light">
              Seluruh pengerjaan harian diselia oleh pengawas lapangan profesional berkelulusan Arsitektur dan Teknik Sipil. Kami bangga dapat mengimplementasi standar kerja K3 (Keselamatan dan Kesehatan Kerja) dasar di lingkungan pemukiman untuk kenyamanan tetangga sekitar rumah Anda.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="border border-zinc-850 p-4 rounded-xl flex items-center gap-3">
                <Users className="w-8 h-8 text-orange-500" />
                <div>
                  <h4 className="text-xs font-bold text-white uppercase font-mono">10+ Profesional</h4>
                  <p className="text-[10px] text-zinc-500">Tukang ahli & asisten sipil berpengalaman</p>
                </div>
              </div>
              <div className="border border-zinc-850 p-4 rounded-xl flex items-center gap-3">
                <Compass className="w-8 h-8 text-orange-500" />
                <div>
                  <h4 className="text-xs font-bold text-white uppercase font-mono">50+ Rumah</h4>
                  <p className="text-[10px] text-zinc-500">Telah berhasil dibangun & direnovasi di Tangsel</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative group">
            <div className="relative rounded-2xl overflow-hidden border border-zinc-800 shadow-2xl">
              <OptimizedImage
                src={IMAGES.about.team}
                alt="Tim Konstruksi Lapangan"
                aspectRatioClassName="aspect-[4/3] md:aspect-[16/10]"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-80" />
              <div className="absolute top-4 right-4 bg-orange-600 text-white font-mono text-[9px] px-2 py-0.5 rounded font-bold uppercase tracking-wider">
                Foto Proyek Lapangan
              </div>
            </div>
          </div>
        </section>

      </main>

    </div>
  );
}
