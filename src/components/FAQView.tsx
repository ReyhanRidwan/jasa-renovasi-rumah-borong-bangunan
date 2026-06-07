import { useState, useMemo } from "react";
import { HelpCircle, ChevronDown, ChevronUp, Search, MessageSquare, Award } from "lucide-react";
import { FAQS_DATA } from "../data/mockData";
import { FAQItem } from "../types";

export default function FAQView() {
  const [activeCategory, setActiveCategory] = useState<"semua" | "layanan" | "biaya" | "waktu">("semua");
  const [openFaqId, setOpenFaqId] = useState<string | null>("faq-1"); // Open first FAQ by default
  const [searchQuery, setSearchQuery] = useState("");

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  // Filter FAQs based on active category and search input
  const filteredFaqs = useMemo(() => {
    return FAQS_DATA.filter((faq) => {
      const matchCat = activeCategory === "semua" || faq.category === activeCategory;
      const matchSearch =
        faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="w-full min-h-screen bg-zinc-950 text-white font-sans flex flex-col">
      
      {/* Header */}
      <header className="relative w-full py-16 px-4 overflow-hidden border-b border-zinc-900" id="faq-view-header">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_-15%,rgba(234,88,12,0.1),transparent)]" />
        <div className="relative z-10 max-w-6xl mx-auto text-center space-y-4">
          <span className="text-xs font-mono text-orange-500 font-bold uppercase tracking-widest block">
            PUSAT INFORMASI
          </span>
          <h1 className="text-3xl md:text-5xl font-black uppercase text-white tracking-wider">
            PERTANYAAN UMUM / FAQ
          </h1>
          <p className="text-xs md:text-sm text-zinc-400 max-w-xl mx-auto leading-relaxed">
            Dapatkan jawaban cepat seputar tata cara pengerjaan kontrak konstruksi borongan, perincian waktu, estimasi anggaran (RAB), dan kepastian garansi.
          </p>
        </div>
      </header>

      {/* Main interactive area */}
      <main className="max-w-4xl mx-auto px-4 py-16 flex-grow w-full space-y-10">
        
        {/* Category selector & Search header */}
        <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-zinc-900 border border-zinc-800/80 p-4 rounded-xl shadow-xl">
          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 w-full md:w-auto">
            {(["semua", "layanan", "biaya", "waktu"] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`py-2 px-3.5 rounded-lg text-xs font-bold uppercase font-mono tracking-wider transition-all duration-200 border cursor-pointer ${
                  activeCategory === cat
                    ? "bg-orange-600 border-orange-500 text-white shadow-lg"
                    : "bg-zinc-950 border-zinc-850 text-zinc-400 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search bar */}
          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Cari pertanyaan..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-850 hover:border-zinc-700 focus:border-orange-500 rounded-lg text-xs py-2 px-4 pl-10 focus:outline-none transition-colors font-sans text-zinc-200"
            />
          </div>
        </div>

        {/* FAQs list accordion */}
        <div className="space-y-4" id="faqs-accordion-list">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq: FAQItem) => {
              const isOpen = openFaqId === faq.id;

              return (
                <div
                  key={faq.id}
                  className={`border rounded-xl transition-all duration-300 overflow-hidden ${
                    isOpen ? "bg-zinc-900 border-orange-500/50 shadow-lg" : "bg-zinc-900/40 border-zinc-850 hover:border-zinc-800"
                  }`}
                >
                  {/* Question row */}
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    type="button"
                    className="w-full p-5 flex items-center justify-between text-left cursor-pointer select-none"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] uppercase font-mono font-bold px-2 py-0.5 rounded bg-zinc-950 border border-zinc-850 text-zinc-400">
                        {faq.category}
                      </span>
                      <h3 className="font-bold text-sm md:text-base text-zinc-100 hover:text-orange-500 transition-colors tracking-wide pr-4">
                        {faq.question}
                      </h3>
                    </div>

                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-orange-500 shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-zinc-500 shrink-0" />
                    )}
                  </button>

                  {/* Answer slide down */}
                  {isOpen && (
                    <div className="px-5 pb-5 pt-0 border-t border-zinc-850/60 mt-2">
                      <p className="text-zinc-300 text-xs md:text-sm leading-relaxed font-light font-sans pt-3">
                        {faq.answer}
                      </p>
                      
                      <div className="flex gap-2 justify-end mt-4 text-[10px] font-mono text-zinc-500">
                        <span>Pemberian Jasa Borong Bangunan Tangsel</span>
                        <span>•</span>
                        <span>Bergaransi Resmi</span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <div className="bg-zinc-900/20 border border-zinc-900 rounded-xl p-12 text-center text-zinc-500 max-w-md mx-auto flex flex-col items-center space-y-4">
              <HelpCircle className="w-10 h-10 text-zinc-700" />
              <div>
                <p className="font-bold text-sm text-zinc-400">Pertanyaan Tidak Ditemukan</p>
                <p className="text-xs text-zinc-500 mt-1">Coba gunakan kata kunci lain seperti 'biaya', 'garansi', 'material', dll.</p>
              </div>
            </div>
          )}
        </div>

        {/* FAQ footer CTA */}
        <section className="bg-zinc-900 border border-zinc-850 p-6 rounded-2xl flex flex-col md:flex-row justify-between items-center gap-6" id="faq-direct-con">
          <div className="space-y-1">
            <h4 className="font-bold text-sm text-white uppercase tracking-wider flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-orange-600" /> PERTANYAAN BELUM TERJAWAB?
            </h4>
            <p className="text-xs text-zinc-400 font-light">
              Tanyakan langsung perihal estimasi spesifikasi material khusus ruko atau rumah tingkat Anda melalui WhatsApp kami.
            </p>
          </div>
          
          <a
            href="https://wa.me/6281296625275?text=Halo%20Jasa%20Renovasi%20Rumah%20%26%20Borong%20Bangunan%2C%20ada%20hal%20yang%20ingin%20saya%20tanyakan."
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2.5 bg-orange-600 hover:bg-orange-500 text-white rounded-lg font-bold text-xs font-mono uppercase tracking-wider shadow-md shrink-0 cursor-pointer"
          >
            CHAT SEKARANG
          </a>
        </section>

      </main>

    </div>
  );
}
