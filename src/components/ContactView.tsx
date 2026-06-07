import React, { useState, useMemo } from "react";
import { MessageSquare, Mail, MapPin, Check, Send, Phone, Map, ExternalLink } from "lucide-react";

export default function ContactView() {
  const [formData, setFormData] = useState({
    nama: "",
    whatsapp: "",
    tipeProyek: "Renovasi Rumah",
    pesan: ""
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nama || !formData.whatsapp) {
      alert("Mohon lengkapi Nama Anda dan Nomor WhatsApp.");
      return;
    }

    setIsSending(true);
    // Simulate API delivery
    setTimeout(() => {
      setIsSending(false);
      setSubmitted(true);
    }, 1200);
  };

  // Construct direct WhatsApp link based on contact form input
  const generatedWaLink = useMemo(() => {
    const textMsg = `Halo Jasa Renovasi Rumah & Borong Bangunan, saya telah mengisi formulir kontak di website:
- Nama: ${formData.nama}
- No. WhatsApp: ${formData.whatsapp}
- Kebutuhan Proyek: ${formData.tipeProyek}
- Detail Pesan: ${formData.pesan || "Mohon informasi penawaran umum."}`;

    return `https://wa.me/6281296625275?text=${encodeURIComponent(textMsg)}`;
  }, [formData]);

  const mapRedirectUrl = "https://maps.google.com/?q=Pd.%20Kacang%20Tim.,%20Kec.%20Pd.%20Aren,%20Kota%20Tangerang%20Selatan,%20Banten%2015226";

  return (
    <div className="w-full min-h-screen bg-zinc-950 text-white font-sans flex flex-col">
      
      {/* Header */}
      <header className="relative w-full py-16 px-4 overflow-hidden border-b border-zinc-900" id="contact-header">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_-15%,rgba(234,88,12,0.1),transparent)]" />
        <div className="relative z-10 max-w-6xl mx-auto text-center space-y-4">
          <span className="text-xs font-mono text-orange-500 font-bold uppercase tracking-widest block">
            HUBUNGI KAMI
          </span>
          <h1 className="text-3xl md:text-5xl font-black uppercase text-white tracking-wider">
            MULAI DISKUSI PROYEK
          </h1>
          <p className="text-xs md:text-sm text-zinc-400 max-w-xl mx-auto leading-relaxed">
            Punya gagasan renovasi atau ingin mendirikan hunian impian berkepastian hukum? Silakan kirim detail kebutuhan Anda di bawah ini.
          </p>
        </div>
      </header>

      {/* Main Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-20 flex-grow space-y-16">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Kolom Kiri: Info Kontak di dalam kotak Zinc-900 yang elegan */}
          <section className="lg:col-span-5 bg-zinc-900 border border-zinc-850 p-8 rounded-2xl space-y-8 shadow-xl" id="contact-info-panel">
            <div className="space-y-2">
              <h3 className="text-lg md:text-xl font-bold uppercase tracking-wider text-orange-500">KANTOR OPERASIONAL</h3>
              <p className="text-xs text-zinc-400 leading-relaxed font-light">
                Butuh pertemuan langsung di kantor lapang kami atau survei ukur bersama? Datanglah atau hubungi nomor layanan di bawah.
              </p>
            </div>

            <div className="space-y-6">
              {/* WhatsApp */}
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-lg bg-orange-600/15 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-orange-500" />
                </div>
                <div>
                  <h4 className="text-xs font-mono font-bold text-zinc-300 uppercase tracking-wider">Nomor Handphone & WhatsApp</h4>
                  <p className="text-sm font-bold text-white mt-1">+62 812-9662-5275</p>
                  <p className="text-[11px] text-zinc-500 mt-0.5">Layanan fast response Senin - Minggu (08.00 - 20.00 WIB)</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-lg bg-orange-600/15 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-orange-500" />
                </div>
                <div>
                  <h4 className="text-xs font-mono font-bold text-zinc-300 uppercase tracking-wider">Email Layanan Pelanggan</h4>
                  <p className="text-sm font-bold text-white mt-1">info@jasarenovasiberkualitas.com</p>
                  <p className="text-[11px] text-zinc-500 mt-0.5">Respon penulisan proposal harga dalam 1x24 jam</p>
                </div>
              </div>

              {/* Lokasi */}
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-lg bg-orange-600/15 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-orange-500" />
                </div>
                <div>
                  <h4 className="text-xs font-mono font-bold text-zinc-300 uppercase tracking-wider">Alamat Fisik Kantor Workshop</h4>
                  <p className="text-sm font-bold text-white mt-1 leading-relaxed">
                    Pd. Kacang Tim., Kec. Pd. Aren, Kota Tangerang Selatan, Banten 15226
                  </p>
                  <p className="text-[11px] text-zinc-500 mt-0.5">Samping Pondok Aren / Bintaro Jaya Sektor 9</p>
                </div>
              </div>
            </div>

            <div className="border-t border-zinc-800 pt-6">
              <a
                href="https://wa.me/6281296625275?text=Halo%20Jasa%20Renovasi%20Rumah%20%26%20Borong%20Bangunan%2C%20saya%20ingin%20berkonsultasi%20mengenai%20rencana%20proyek%20survei%20gratis."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 bg-orange-600 hover:bg-orange-500 text-white rounded-xl text-xs font-bold text-center uppercase tracking-widest transition-colors block cursor-pointer"
              >
                HUBUNGI DILUAR PORTAL (WHATSAPP DIRECT)
              </a>
            </div>
          </section>

          {/* Kolom Kanan: Formulir kontak dengan input yang bersih */}
          <section className="lg:col-span-7 bg-zinc-900 border border-zinc-850 p-8 rounded-2xl shadow-xl flex flex-col justify-between self-stretch" id="contact-form-panel">
            {submitted ? (
              <div className="bg-orange-600/10 border border-orange-500/30 p-8 rounded-xl text-center space-y-4 my-auto flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-orange-600 text-white flex items-center justify-center">
                  <Check className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white uppercase tracking-wider">Formulir Pesan Terkirim!</h3>
                  <p className="text-xs text-zinc-300 mt-2 leading-relaxed max-w-md">
                    Terima kasih telah menghubungi Jasa Renovasi Rumah & Borong Bangunan. Untuk mempercepat tinjauan tim arsitek kami, silakan beralih ke WhatsApp dengan tombol di bawah untuk mengirim data langsung.
                  </p>
                </div>

                <div className="pt-4">
                  <a
                    href={generatedWaLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold uppercase tracking-wider rounded-lg shadow-md cursor-pointer"
                  >
                    KIRIM VIA WHATSAPP KLIEN <Send className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-5">
                <h3 className="text-lg font-bold uppercase tracking-wider text-orange-500 pb-2 border-b border-zinc-800">
                  KIRIM FORMULIR KONSULTASI
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Nama */}
                  <div className="flex flex-col space-y-2">
                    <label className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider">NAMA PELANGGAN (WAJIB)</label>
                    <input
                      type="text"
                      name="nama"
                      required
                      placeholder="Masukkan nama Anda..."
                      value={formData.nama}
                      onChange={handleInputChange}
                      className="w-full bg-zinc-950 border border-zinc-800 hover:border-zinc-700 focus:border-orange-500 rounded-lg text-xs py-3 px-4 focus:outline-none transition-colors text-zinc-200 font-sans"
                    />
                  </div>

                  {/* WhatsApp */}
                  <div className="flex flex-col space-y-2">
                    <label className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider">NOMOR WHATSAPP (WAJIB)</label>
                    <input
                      type="tel"
                      name="whatsapp"
                      required
                      placeholder="Contoh: 08129662xxxx"
                      value={formData.whatsapp}
                      onChange={handleInputChange}
                      className="w-full bg-zinc-950 border border-zinc-800 hover:border-zinc-700 focus:border-orange-500 rounded-lg text-xs py-3 px-4 focus:outline-none transition-colors text-zinc-200 font-sans"
                    />
                  </div>
                </div>

                {/* Jenis Kebutuhan */}
                <div className="flex flex-col space-y-2">
                  <label className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider">TIPE PROYEK KONSTRUKSI</label>
                  <select
                    name="tipeProyek"
                    value={formData.tipeProyek}
                    onChange={handleInputChange}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg text-xs py-3 px-4 focus:outline-none focus:border-orange-500 text-zinc-300 font-sans"
                  >
                    <option value="Renovasi Rumah">Renovasi Rumah (Pembongkaran / Pemugaran sebagian)</option>
                    <option value="Bangun Baru">Bangun Rumah Tinggal Dari Nol (All-In)</option>
                    <option value="Arsitektur & Desain">Arsitektur & Visualisasi Interior 3D</option>
                    <option value="Borongan Konstruksi">Borongan Tenaga Kerja / Pekerjaan Dak Beton</option>
                  </select>
                </div>

                {/* Pesan */}
                <div className="flex flex-col space-y-2">
                  <label className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider">DETAIL SPESIFIKASI ATAU PESAN TAMBAHAN</label>
                  <textarea
                    name="pesan"
                    rows={4}
                    placeholder="Sebutkan luas perkiraan bangunan atau rincian atap rumah yang ingin diperbaiki dan spek material..."
                    value={formData.pesan}
                    onChange={handleInputChange}
                    className="w-full bg-zinc-950 border border-zinc-800 hover:border-zinc-700 focus:border-orange-500 rounded-lg text-xs py-3 px-4 focus:outline-none transition-colors text-zinc-200 font-sans resize-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSending}
                    className="w-full bg-orange-600 hover:bg-orange-500 text-white py-3.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer border border-orange-500 shadow-md"
                  >
                    {isSending ? "MENGIRIM..." : "KIRIM SEKARANG & BUKA WHATSAPP"}
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            )}
          </section>

        </div>

        {/* Bagian bawah menampilkan placeholder Google Maps menggunakan gambar statis dengan overlay ikon pin lokasi yang interaktif */}
        <section className="space-y-4" id="contact-map-section">
          <div className="flex justify-between items-center flex-wrap gap-4 border-b border-zinc-900 pb-4">
            <div>
              <h3 className="text-base font-bold text-white uppercase tracking-wider">PETA LOKASI WORKSHOP KAMI</h3>
              <p className="text-xs text-zinc-500 font-light mt-0.5">Pd. Kacang Tim., Kec. Pd. Aren, Kota Tangerang Selatan, Banten 15226</p>
            </div>
            
            <a
              href={mapRedirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-orange-500 hover:text-orange-400 font-mono font-semibold hover:underline cursor-pointer"
            >
              BUKA DI GOOGLE MAPS ASLI <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Interactive Statis Maps Overlay */}
          <div className="relative h-80 w-full bg-zinc-900 border border-zinc-850 rounded-2xl overflow-hidden shadow-xl group">
            {/* Custom stylized vector blueprint grid representing the map design */}
            <div className="absolute inset-0 bg-zinc-950 opacity-95">
              {/* Fake road patterns styled with css */}
              <div className="absolute top-1/3 left-0 w-full h-12 bg-zinc-900 border-y border-zinc-800 rotate-2 opacity-50" />
              <div className="absolute top-0 left-1/4 w-12 h-full bg-zinc-900 border-x border-zinc-800 -rotate-12 opacity-50" />
              <div className="absolute bottom-1/4 left-0 w-full h-16 bg-zinc-900 border-y border-zinc-800 -rotate-6 opacity-30" />
              <div className="absolute top-0 right-1/3 w-16 h-full bg-zinc-900 border-x border-zinc-800 rotate-6 opacity-45" />

              {/* Blueprint coordinate numbers representing visual density */}
              <div className="absolute top-5 left-10 font-mono text-[9px] text-zinc-650 opacity-40">Lat: -6.234320 // Lon: 106.697410</div>
              <div className="absolute bottom-5 right-10 font-mono text-[9px] text-zinc-650 opacity-40">Pondok Kacang Timur, Pondok Aren, Tangsel</div>
              
              {/* Some dummy map features like parks or rivers */}
              <div className="absolute top-1/4 right-1/4 w-32 h-20 bg-emerald-900/10 rounded-full blur-xl border border-emerald-950/15" />
              <div className="absolute bottom-1/3 left-10 w-40 h-24 bg-zinc-900/40 rounded-full blur-md" />
            </div>

            {/* Glowing static central marker (Interactive pin) which highlights on hover! */}
            <a
              href={mapRedirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group/pin cursor-pointer z-20"
            >
              {/* Pulse ripple circles */}
              <div className="absolute -inset-4 bg-orange-500/30 rounded-full blur-sm animate-ping duration-[2000ms]" />
              <div className="absolute -inset-8 bg-orange-600/10 rounded-full blur hover:bg-orange-500/20 transition-colors" />

              {/* Pin logo */}
              <div className="relative w-12 h-12 rounded-full bg-zinc-900 border-2 border-orange-500 flex items-center justify-center text-orange-500 shadow-2xl group-hover/pin:bg-orange-600 group-hover/pin:text-white group-hover/pin:scale-110 transition-all duration-300">
                <MapPin className="w-6 h-6 animate-bounce" />
              </div>

              {/* Tooltip prompt */}
              <div className="mt-2 bg-orange-600/95 backdrop-blur-sm text-white text-[10px] font-mono font-bold px-3 py-1 rounded-md shadow-lg tracking-wider whitespace-nowrap border border-orange-500 uppercase">
                Pondok Kacang Timur, Pondok Aren (Tangerang Selatan)
              </div>
            </a>

            {/* Hint message on Map footer */}
            <div className="absolute bottom-4 left-4 bg-zinc-900/95 backdrop-blur-sm px-3.5 py-1.5 rounded-lg border border-zinc-800 text-[10px] font-mono text-zinc-400">
              * Klik ikon Pin atau tombol di atas untuk membuka peta rute Google Maps secara langsung.
            </div>
          </div>
        </section>

      </main>

    </div>
  );
}
