import React from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import logoUrl from "@assets/image_1781972760517.png";
import { Menu, X, Instagram, Facebook } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useBookingModal } from "@/context/BookingModalContext";

export function Navbar() {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const { openModal } = useBookingModal();

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Services", href: "#services" },
    { name: "Destinations", href: "#destinations" },
    { name: "About Us", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/90 backdrop-blur-md shadow-sm py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-6 max-w-7xl flex items-center justify-between">
        <Link href="/" onClick={() => { setMobileMenuOpen(false); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="flex items-center gap-3 z-50 relative">
          <div className="h-16 w-16 rounded-full overflow-hidden border-2 border-primary/20 bg-white shrink-0">
            <img src={logoUrl} alt="Epic Travel Agent PLC" className="h-full w-full object-cover" />
          </div>
          <div className={`flex flex-col ${isScrolled ? "text-primary" : "text-white"}`}>
            <span className="font-serif font-extrabold text-xl leading-tight tracking-tight">EPIC TRAVEL</span>
            <span className="text-[0.65rem] font-sans tracking-widest uppercase opacity-80 font-semibold">Agent PLC</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-accent ${
                isScrolled ? "text-foreground" : "text-white/90"
              }`}
            >
              {link.name}
            </a>
          ))}
          <div className="flex items-center gap-2">
            <a href="https://www.instagram.com/epictravelagentplc/" target="_blank" rel="noopener noreferrer" className={`p-1.5 rounded-full transition-colors hover:text-accent ${isScrolled ? "text-foreground" : "text-white/90"}`} aria-label="Instagram">
              <Instagram size={18} />
            </a>
            <a href="https://www.facebook.com/profile.php?id=61572163387466" target="_blank" rel="noopener noreferrer" className={`p-1.5 rounded-full transition-colors hover:text-accent ${isScrolled ? "text-foreground" : "text-white/90"}`} aria-label="Facebook">
              <Facebook size={18} />
            </a>
            <a href="https://www.tiktok.com/@epic.travel.agent" target="_blank" rel="noopener noreferrer" className={`p-1.5 rounded-full transition-colors hover:text-accent ${isScrolled ? "text-foreground" : "text-white/90"}`} aria-label="TikTok">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.01-.06z"/>
              </svg>
            </a>
          </div>
          <Button
            onClick={openModal}
            className={`rounded-full px-6 font-semibold shadow-md transition-transform hover:scale-105 ${
              isScrolled
                ? "bg-primary text-primary-foreground hover:bg-primary/90"
                : "bg-white text-primary hover:bg-white/90"
            }`}
          >
            Book Now
          </Button>
        </nav>

        {/* Mobile Nav Toggle */}
        <button
          className={`md:hidden z-50 relative p-2 ${
            isScrolled || mobileMenuOpen ? "text-primary" : "text-white"
          }`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Nav */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-0 left-0 right-0 bg-white shadow-xl pt-24 pb-8 px-6 flex flex-col gap-6 md:hidden"
            >
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-lg font-medium text-foreground py-2 border-b border-border/50"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <Button
                onClick={() => { openModal(); setMobileMenuOpen(false); }}
                className="w-full rounded-full mt-4 h-12 text-base"
              >
                Book Now
              </Button>
              <div className="flex items-center justify-center gap-6 pt-2">
                <a href="https://www.instagram.com/epictravelagentplc/" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-accent transition-colors" aria-label="Instagram">
                  <Instagram size={22} />
                </a>
                <a href="https://www.facebook.com/profile.php?id=61572163387466" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-accent transition-colors" aria-label="Facebook">
                  <Facebook size={22} />
                </a>
                <a href="https://www.tiktok.com/@epic.travel.agent" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-accent transition-colors" aria-label="TikTok">
                  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.01-.06z"/>
                  </svg>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
