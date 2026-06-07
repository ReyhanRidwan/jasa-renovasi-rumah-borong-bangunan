import { useState, startTransition } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Hammer, Phone, MapPin, Heart, ArrowUp } from "lucide-react";
import { optimizeCloudinary } from "./constants/images";
import ScrollToTop from "./components/ScrollToTop";

// Page Imports
import HomeView from "./components/HomeView";
import ProjectsView from "./components/ProjectsView";
import ServicesView from "./components/ServicesView";
import AboutView from "./components/AboutView";
import FAQView from "./components/FAQView";
import ContactView from "./components/ContactView";

type TabName = "Home" | "Projects" | "Services" | "About Us" | "FAQ" | "Contact";

export default function App() {
  const [currentTab, setCurrentTab] = useState<TabName>("Home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleTabChange = (tab: TabName) => {
    startTransition(() => {
      setCurrentTab(tab);
    });
    setMobileMenuOpen(false);
  };

  // Render the matching view
  const renderActiveView = () => {
    switch (currentTab) {
      case "Home":
        return <HomeView setTab={(tab) => handleTabChange(tab as TabName)} />;
      case "Projects":
        return <ProjectsView setTab={(tab) => handleTabChange(tab as TabName)} />;
      case "Services":
        return <ServicesView setTab={(tab) => handleTabChange(tab as TabName)} />;
      case "About Us":
        return <AboutView />;
      case "FAQ":
        return <FAQView />;
      case "Contact":
        return <ContactView />;
      default:
        return <HomeView setTab={(tab) => handleTabChange(tab as TabName)} />;
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white font-sans flex flex-col justify-between selection:bg-orange-600 selection:text-white antialiased">
      {/* 1. Scroll To Top router-state watcher */}
      <ScrollToTop watchValue={currentTab} />

      {/* 2. Sticky Translucent Glassmorphism Header */}
      <nav className="sticky top-0 z-50 bg-zinc-950/85 backdrop-blur-md border-b border-zinc-900/60 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-18 md:h-20">
            {/* Brand Logo & Name */}
            <div
              className="flex items-center gap-2.5 cursor-pointer selection:bg-transparent"
              onClick={() => handleTabChange("Home")}
            >
              <div className="w-9 h-9 rounded-lg bg-orange-600 flex items-center justify-center text-white shadow-xl shadow-orange-600/10">
                <Hammer className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs md:text-sm font-black uppercase tracking-wider text-white leading-none">
                  JASA RENOVASI RUMAH
                </span>
                <span className="text-[10px] md:text-xs font-bold text-orange-500 uppercase tracking-widest leading-none mt-1">
                  & BORONG BANGUNAN
                </span>
              </div>
            </div>

            {/* Desktop Navigation Links (6 tabs) */}
            <div className="hidden lg:flex items-center gap-1">
              {(["Home", "Projects", "Services", "About Us", "FAQ", "Contact"] as TabName[]).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => handleTabChange(tab)}
                  className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-200 select-none ${
                    currentTab === tab
                      ? "text-orange-500 bg-orange-500/5 font-extrabold border-b-2 border-orange-600 rounded-b-none"
                      : "text-zinc-400 hover:text-white hover:bg-zinc-900"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Direct Quick WhatsApp Call Button (Desktop) */}
            <div className="hidden lg:block">
              <a
                href="https://wa.me/6281296625275?text=Halo%20Jasa%20Renovasi%20Rumah%20%26%20Borong%20Bangunan%2C%20saya%20tertarik%20untuk%20berkonsultasi."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4.5 py-2.5 rounded-full bg-orange-600 hover:bg-orange-500 active:bg-orange-700 text-white font-bold text-xs uppercase tracking-wide transition-all shadow-md cursor-pointer select-none"
              >
                <Phone className="w-3.5 h-3.5" /> WA: 0812-9662-5275
              </a>
            </div>

            {/* Mobile Hamburger Trigger */}
            <div className="lg:hidden">
              <button
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-orange-500 cursor-pointer"
                aria-label="Toggle mobile menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5 text-white" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Flyout Navigation Panel */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden bg-zinc-900 border-b border-zinc-850 overflow-hidden"
            >
              <div className="px-4 py-6 space-y-2 flex flex-col">
                {(["Home", "Projects", "Services", "About Us", "FAQ", "Contact"] as TabName[]).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => handleTabChange(tab)}
                    className={`w-full text-left py-3 px-4 rounded-xl text-sm font-bold uppercase tracking-wider transition-colors ${
                      currentTab === tab
                        ? "bg-orange-600 text-white shadow-md font-extrabold"
                        : "text-zinc-400 hover:bg-zinc-805 hover:text-white"
                    }`}
                  >
                    {tab}
                  </button>
                ))}

                <div className="pt-4 border-t border-zinc-800 mt-2">
                  <a
                    href="https://wa.me/6281296625275?text=Halo%20Jasa%20Renovasi%20Rumah%20%26%20Borong%20Bangunan%2C%20saya%20tertarik%20konsultasi%20via%20HP."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 bg-zinc-950 border border-zinc-800 text-orange-500 rounded-xl font-bold uppercase tracking-widest text-xs text-center flex items-center justify-center gap-2"
                  >
                    <Phone className="w-4 h-4 text-orange-500" /> HUBUNGI LANGSUNG VIA WHATSAPP
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* 3. Main Content Stage with transition fades */}
      <div className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentTab}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="w-full"
          >
            {renderActiveView()}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 4. Complete Footer detailing company brand and locations */}
      <footer className="bg-zinc-950 border-t border-zinc-900/80 pt-16 pb-8 text-zinc-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 mb-12">
          {/* Col 1: Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5 selection:bg-transparent">
              <div className="w-8 h-8 rounded-lg bg-orange-600 flex items-center justify-center text-white">
                <Hammer className="w-4.5 h-4.5" />
              </div>
              <span className="text-white font-extrabold uppercase tracking-widest text-xs font-mono">
                JASA RENOVASI & BORONG BANGUNAN
              </span>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed font-light">
              Membangun dengan integritas sipil murni, material nasional (SNI) unggulan, serta sistem administrasi RAB transparan bebas sengketa biaya tambahan di pertengahan jalan. Pilihan kontraktor premium bergaransi resmi di Tangerang Selatan.
            </p>
            <div className="flex items-center gap-2 text-[11px] text-zinc-500">
              <MapPin className="w-4 h-4 text-orange-600 shrink-0" />
              <span>Pd. Kacang Timur, Pondok Aren, Kota Tangerang Selatan, Banten 15226</span>
            </div>
          </div>

          {/* Col 2: Quick Navigation Links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest font-mono">
              LINK NAVIGASI CEPAT
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {(["Home", "Projects", "Services", "About Us", "FAQ", "Contact"] as TabName[]).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => handleTabChange(tab)}
                  className="text-left text-zinc-400 hover:text-white transition-colors duration-150 py-1"
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Col 3: Layanan Kontak Detail */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest font-mono">
              KONTAK DAN LAYANAN
            </h4>
            <ul className="space-y-3 text-xs">
              <li>
                <span className="text-zinc-600 font-mono block">WHATSAPP RESMI KANTOR</span>
                <a
                  href="https://wa.me/6281296625275"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white font-bold hover:text-orange-500 mt-0.5 inline-block"
                >
                  +62 812-9662-5275 (Ir. Hendra)
                </a>
              </li>
              <li>
                <span className="text-zinc-600 font-mono block">EMAIL SUPPORT</span>
                <span className="text-zinc-300">info@jasarenovasiberkualitas.com</span>
              </li>
              <li>
                <span className="text-zinc-600 font-mono block">WILAYAH OPERASIONAL UTAMA</span>
                <span className="text-zinc-300">Tangerang Selatan, Serpong, Bintaro Jaya, Pondok Aren, BSD City, & Jakarta Selatan</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider & Copyright */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-zinc-900 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] text-zinc-600">
          <p className="font-mono">
            &copy; {new Date().getFullYear()} Jasa Renovasi Rumah & Borong Bangunan Tangerang Selatan. All Rights Reserved.
          </p>
          <div className="flex items-center gap-1.5 font-sans">
            <span>Dibuat dengan presisi tinggi sipil</span>
            <Heart className="w-3.5 h-3.5 text-orange-600 fill-orange-600" />
            <span>untuk generasi Tangsel</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
