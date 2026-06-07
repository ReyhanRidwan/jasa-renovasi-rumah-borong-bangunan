import { useState, useMemo } from "react";
import { Calculator, Check, ArrowRight, HelpCircle } from "lucide-react";

type MaterialSpec = "standar" | "medium" | "premium";

export default function CostCalculator() {
  const [luasBangunan, setLuasBangunan] = useState<number>(100);
  const [jumlahLantai, setJumlahLantai] = useState<number>(2);
  const [kualitasMaterial, setKualitasMaterial] = useState<MaterialSpec>("medium");

  // Rates definition per m² in Rupiah based on construction quality in Indonesia (2026)
  const RATES = {
    standar: {
      min: 3500000,
      max: 4200000,
      specs: [
        "Semen Tiga Roda / setara & Besi bertulang SNI",
        "Dinding Bata Ringan (Hebel) + cat Jotun/merek lokal standar",
        "Lantai keramik lokal ukuran 40x40 standar",
        "Kusen kayu oven standar atau aluminium ekonomis",
        "Atap galvalum baja ringan dengan genteng beton flat ekonomis",
        "Sanitari wastafel & closet standar lokal"
      ]
    },
    medium: {
      min: 4500000,
      max: 5500000,
      specs: [
        "Semen Gresik / Tiga Roda premium & Struktur beton K-225/K-250",
        "Dinding Hebel / Bata merah ekspor + cat Dulux/Jotun Shield",
        "Lantai Granit Porselen premium 60x60 atau 80x80",
        "Kusen Aluminium modern tebal (merek Alexindo / setara)",
        "Atap baja ringan kualitas premium + Genteng keramik M-Class / Kanmuri",
        "Sanitari lengkap merek TOTO / setara"
      ]
    },
    premium: {
      min: 6000000,
      max: 8000000,
      specs: [
        "Konstruksi beton bertulang kuat tinggi bersertifikat uji tekan",
        "Dinding batu bata merah super + cat premium Dulux Ambiance weather-proof",
        "Lantai Marmer mewah lokal atau Granit slab ukuran besar khusus impor",
        "Kusen Aluminium premium soundproof & daun pintu Kayu Jati / Merbau premium",
        "Atap baja berat premium + Genteng aspal / keramik berglasir mewah + insulasi panas",
        "Sanitari premium TOTO mewah (Smart toilet, shower, bathtub mewah)",
        "Tersedia instalasi sistem smart home dasar & kustom interior"
      ]
    }
  };

  // Calculate results
  const calculation = useMemo(() => {
    // Total area is typically Luas Bangunan (which is cumulative of all floors)
    // We can assume cumulative area to simplify. Or: Luas Bangunan is the "luas tanah dasar" * "jumlah lantai" if cumulative.
    // Let's specify that the slider represents "Luas Bangunan Kumulatif" (Total Luas Semua Lantai).
    const rate = RATES[kualitasMaterial];
    
    // Multiplier for floors (above 1 floor, there is a small structural complexity premium, e.g. solid foundation, columns, slab)
    const factor = jumlahLantai === 1 ? 1.0 : jumlahLantai === 2 ? 1.05 : 1.1;

    const baseMin = rate.min * factor;
    const baseMax = rate.max * factor;

    const totalMin = baseMin * luasBangunan;
    const totalMax = baseMax * luasBangunan;

    // Breakdown estimation in IDR
    // 15% foundation, 30% structure, 20% walls/doors/windows, 15% roof/ceiling, 20% finishing
    const rincian = {
      pondasi: Math.round(totalMin * 0.15),
      struktur: Math.round(totalMin * 0.30),
      arsitektur: Math.round(totalMin * 0.20),
      atap: Math.round(totalMin * 0.15),
      finishing: Math.round(totalMin * 0.20)
    };

    return {
      rateMin: baseMin,
      rateMax: baseMax,
      totalMin,
      totalMax,
      avgTotal: (totalMin + totalMax) / 2,
      rincian
    };
  }, [luasBangunan, jumlahLantai, kualitasMaterial]);

  // Format currency
  const formatIDR = (num: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0
    }).format(num);
  };

  // Format WhatsApp message
  const waUrl = useMemo(() => {
    const textMsg = `Halo Jasa Renovasi Rumah & Borong Bangunan, saya ingin berkonsultasi mengenai rencana proyek pembangunan saya.

Berikut rincian dari hasil simulasi Kalkulator RAB Kasar:
- Total Luas Bangunan: ${luasBangunan} m²
- Jumlah Lantai: ${jumlahLantai} Lantai
- Kualitas Material: Spek ${kualitasMaterial.toUpperCase()}
- Estimasi Biaya Kasar: ${formatIDR(calculation.totalMin)} s/d ${formatIDR(calculation.totalMax)}

Mohon info penjadwalan survei lokasi gratis dan diskusi lebih lanjut di daerah/alamat kami. Terima kasih.`;

    return `https://wa.me/6281296625275?text=${encodeURIComponent(textMsg)}`;
  }, [luasBangunan, jumlahLantai, kualitasMaterial, calculation]);

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 lg:p-8 shadow-2xl" id="rab-calculator">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-orange-600/20 text-orange-500 flex items-center justify-center">
          <Calculator className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-white uppercase tracking-wider">Kalkulator Biaya Bangun Rumah</h3>
          <p className="text-xs text-zinc-400">Simulasikan Estimasi Rencana Anggaran Biaya (RAB) Kasar secara Instan</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Form Controls */}
        <div className="lg:col-span-5 flex flex-col space-y-6">
          {/* Luas Bangunan Component */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-mono tracking-wide text-zinc-300 uppercase">Luas Bangunan Total</label>
              <span className="text-sm font-mono font-bold text-orange-500">{luasBangunan} m²</span>
            </div>
            <input
              type="range"
              min="20"
              max="600"
              step="5"
              value={luasBangunan}
              onChange={(e) => setLuasBangunan(Number(e.target.value))}
              className="w-full accent-orange-600 bg-zinc-800 h-2 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-zinc-500 font-mono mt-1">
              <span>Min: 20 m²</span>
              <span>Max: 600 m²</span>
            </div>
          </div>

          {/* Jumlah Lantai Component */}
          <div>
            <label className="text-xs font-mono tracking-wide text-zinc-300 uppercase block mb-3">Jumlah Lantai</label>
            <div className="grid grid-cols-3 gap-2">
              {[1, 2, 3].map((floor) => (
                <button
                  key={floor}
                  type="button"
                  onClick={() => setJumlahLantai(floor)}
                  className={`py-2 px-3 text-sm font-bold font-mono rounded-lg border transition-all duration-200 ${jumlahLantai === floor ? "bg-orange-600 border-orange-500 text-white shadow-lg" : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-white"}`}
                >
                  {floor} Lantai
                </button>
              ))}
            </div>
          </div>

          {/* Kualitas Material Component */}
          <div>
            <label className="text-xs font-mono tracking-wide text-zinc-300 uppercase block mb-3">Spesifikasi Material</label>
            <div className="grid grid-cols-3 gap-2 mb-4">
              {(["standar", "medium", "premium"] as MaterialSpec[]).map((spec) => (
                <button
                  key={spec}
                  type="button"
                  onClick={() => setKualitasMaterial(spec)}
                  className={`py-2 px-1 text-xs font-bold uppercase tracking-wider rounded-lg border transition-all duration-200 ${kualitasMaterial === spec ? "bg-orange-600 border-orange-500 text-white shadow-lg" : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-white"}`}
                >
                  {spec}
                </button>
              ))}
            </div>

            {/* Spec features list */}
            <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-850/60 flex flex-col space-y-2">
              <span className="text-[10px] font-mono tracking-wider text-orange-500 uppercase block mb-1">
                Catatan Paket Spek {kualitasMaterial.toUpperCase()}:
              </span>
              {RATES[kualitasMaterial].specs.map((specItem, idx) => (
                <div key={idx} className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-orange-500 shrink-0 mt-0.5" />
                  <span className="text-[11px] text-zinc-300 leading-relaxed font-sans">{specItem}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Results Pane */}
        <div className="lg:col-span-7 bg-zinc-950 rounded-2xl p-6 border border-zinc-850 flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase block mb-1">
              ESTIMASI TOTAL ANGGARAN BIAYA (RAB KASAR)
            </span>
            
            <div className="border-b border-zinc-850 pb-5 mb-5">
              <p className="text-2xl md:text-3xl font-extrabold text-orange-500 tracking-tight font-sans">
                {formatIDR(calculation.totalMin)} <span className="text-xs md:text-base text-zinc-500 font-medium">s/d</span> {formatIDR(calculation.totalMax)}
              </p>
              <p className="text-[11px] text-zinc-400 mt-2 leading-relaxed">
                * Estimasi rata-rata per meter persegi: <strong className="text-zinc-200 font-mono">{formatIDR(calculation.rateMin)} - {formatIDR(calculation.rateMax)} / m²</strong> (sudah termasuk beban struktural, jasa tukang, & bahan baku material).
              </p>
            </div>

            {/* Detailed breakdown graphics */}
            <div className="space-y-3">
              <span className="text-[10px] font-mono tracking-wider text-zinc-400 uppercase block">
                Prediksi Alokasi Rincian Pekerjaan:
              </span>
              
              {/* Row 1: Pondasi */}
              <div>
                <div className="flex justify-between text-xs text-zinc-300 mb-1">
                  <span>Pondasi & Persiapan (15%)</span>
                  <span className="font-mono text-zinc-400">{formatIDR(calculation.rincian.pondasi)}</span>
                </div>
                <div className="w-full bg-zinc-900 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-orange-600 h-full rounded-full" style={{ width: "15%" }} />
                </div>
              </div>

              {/* Row 2: Struktur */}
              <div>
                <div className="flex justify-between text-xs text-zinc-300 mb-1">
                  <span>Struktur Beton Bertulang (30%)</span>
                  <span className="font-mono text-zinc-400">{formatIDR(calculation.rincian.struktur)}</span>
                </div>
                <div className="w-full bg-zinc-900 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-orange-600 h-full rounded-full" style={{ width: "30%" }} />
                </div>
              </div>

              {/* Row 3: Dinding & Kusen */}
              <div>
                <div className="flex justify-between text-xs text-zinc-300 mb-1">
                  <span>Dinding & Arsitektural (20%)</span>
                  <span className="font-mono text-zinc-400">{formatIDR(calculation.rincian.arsitektur)}</span>
                </div>
                <div className="w-full bg-zinc-900 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-orange-600 h-full rounded-full" style={{ width: "20%" }} />
                </div>
              </div>

              {/* Row 4: Atap */}
              <div>
                <div className="flex justify-between text-xs text-zinc-300 mb-1">
                  <span>Atap, Baja Ringan & Plafon (15%)</span>
                  <span className="font-mono text-zinc-400">{formatIDR(calculation.rincian.atap)}</span>
                </div>
                <div className="w-full bg-zinc-900 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-orange-600 h-full rounded-full" style={{ width: "15%" }} />
                </div>
              </div>

              {/* Row 5: Finishing */}
              <div>
                <div className="flex justify-between text-xs text-zinc-300 mb-1">
                  <span>Finishing & Sanitari (20%)</span>
                  <span className="font-mono text-zinc-400">{formatIDR(calculation.rincian.finishing)}</span>
                </div>
                <div className="w-full bg-zinc-900 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-orange-600 h-full rounded-full" style={{ width: "20%" }} />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-zinc-850">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-4 bg-orange-600 hover:bg-orange-500 active:bg-orange-700 text-white rounded-xl font-bold text-center tracking-wide font-sans transition-all duration-200 shadow-xl flex items-center justify-center gap-2 group cursor-pointer"
            >
              Ajukan Survei & Desain Gratis Sekarang
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
            
            <p className="text-[10px] text-zinc-500 mt-3 text-center italic leading-relaxed">
              * Perhitungan di atas bersifat estimasi kasar awal (simulasi). Anggaran resmi final akan diterbitkan bersasarkan survei pengukuran lahan & kesepakatan desain gambar kerja penuh.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
