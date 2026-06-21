import React, { useState } from "react";
import { Link } from "wouter";
import logoUrl from "@assets/image_1781972760517.png";
import { Mail, MapPin, Phone, ArrowRight, CheckCircle, Instagram, Facebook } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = () => {
    if (email && email.includes("@")) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer className="bg-primary text-primary-foreground pt-20 pb-10" id="contact">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="flex flex-col gap-6">
            <Link href="/" className="flex items-center gap-3 inline-block">
              <div className="h-14 w-14 rounded-full overflow-hidden bg-white border-2 border-white/20">
                <img src={logoUrl} alt="Epic Travel Agent PLC" className="h-full w-full object-cover" />
              </div>
              <div className="flex flex-col text-white">
                <span className="font-serif font-bold text-xl leading-tight">EPIC TRAVEL</span>
                <span className="text-[0.65rem] font-sans tracking-wider uppercase opacity-80">Agent PLC</span>
              </div>
            </Link>
            <p className="text-primary-foreground/80 text-sm leading-relaxed max-w-xs">
              Your satisfaction is our priority. We help you explore the world with quiet confidence and first-class service.
            </p>
            <div className="flex items-center gap-3 mt-2">
              <a href="https://www.instagram.com/epictravelagentplc/" target="_blank" rel="noopener noreferrer" className="bg-primary-foreground/10 hover:bg-accent transition-colors p-2.5 rounded-full" aria-label="Instagram">
                <Instagram size={18} />
              </a>
              <a href="https://www.facebook.com/profile.php?id=61572163387466" target="_blank" rel="noopener noreferrer" className="bg-primary-foreground/10 hover:bg-accent transition-colors p-2.5 rounded-full" aria-label="Facebook">
                <Facebook size={18} />
              </a>
              <a href="https://www.tiktok.com/@epic.travel.agent" target="_blank" rel="noopener noreferrer" className="bg-primary-foreground/10 hover:bg-accent transition-colors p-2.5 rounded-full" aria-label="TikTok">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.01-.06z"/>
                </svg>
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="font-serif font-semibold text-lg mb-2">Services</h4>
            <ul className="flex flex-col gap-3 text-sm text-primary-foreground/80">
              <li className="hover:text-accent transition-colors"><a href="#services">Airline Ticketing</a></li>
              <li className="hover:text-accent transition-colors"><a href="#services">Visa Assistance</a></li>
              <li className="hover:text-accent transition-colors"><a href="#services">Hotel Booking</a></li>
              <li className="hover:text-accent transition-colors"><a href="#services">Travel Packages</a></li>
              <li className="hover:text-accent transition-colors"><a href="#services">International Tours</a></li>
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="font-serif font-semibold text-lg mb-2">Contact Us</h4>
            <ul className="flex flex-col gap-4 text-sm text-primary-foreground/80">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-accent shrink-0 mt-0.5" />
                <span>TIGIS BLDG 301 BOLE ROAD,<br/>INFRONT OF DEMBEL CITY CENTER,<br/>ADDIS ABABA, ETHIOPIA</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-accent shrink-0" />
                <div className="flex flex-col">
                  <span>+251 926 829 999</span>
                  <span>+251 926 839 999</span>
                  <span>+251 926 879 999</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={18} className="text-accent shrink-0 mt-0.5" />
                <div className="flex flex-col gap-0.5">
                  <a href="mailto:info@epictagent.com" className="hover:text-accent transition-colors">info@epictagent.com</a>
                  <a href="mailto:epictravelagentplc@gmail.com" className="hover:text-accent transition-colors">epictravelagentplc@gmail.com</a>
                </div>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="font-serif font-semibold text-lg mb-2">Newsletter</h4>
            <p className="text-primary-foreground/80 text-sm">Subscribe to receive exclusive travel offers.</p>
            {subscribed ? (
              <div className="flex items-center gap-2 mt-2 text-accent font-medium text-sm">
                <CheckCircle size={18} />
                <span>Thank you for subscribing!</span>
              </div>
            ) : (
              <div className="flex mt-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSubscribe()}
                  placeholder="Your email address"
                  className="bg-primary-foreground/10 border border-primary-foreground/20 text-white placeholder:text-white/50 px-4 py-2 rounded-l-md w-full focus:outline-none focus:ring-1 focus:ring-accent"
                />
                <Button onClick={handleSubscribe} className="rounded-l-none bg-accent hover:bg-accent/90 text-primary font-bold px-4">
                  <ArrowRight size={18} />
                </Button>
              </div>
            )}
            <div className="mt-4 pt-4 border-t border-primary-foreground/10">
              <p className="text-xs text-primary-foreground/60">
                Abdurezack Hussien, CEO
              </p>
            </div>
          </div>
        </div>

        {/* Google Maps Embed */}
        <div className="mb-10 rounded-2xl overflow-hidden border border-primary-foreground/10">
          <iframe
            title="Epic Travel Agent PLC Office Location"
            src="https://maps.google.com/maps?q=Dembel+City+Center+Bole+Road+Addis+Ababa+Ethiopia&output=embed"
            width="100%"
            height="280"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <div className="border-t border-primary-foreground/10 pt-8 pb-4 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-primary-foreground/60">
          <p>&copy; {new Date().getFullYear()} Epic Travel Agent PLC. All rights reserved.</p>
          <div className="flex items-center gap-3">
            {/* Instagram */}
            <a href="https://www.instagram.com/epictravelagentplc/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"
              className="hover:scale-110 transition-transform duration-200"
              style={{ display: "inline-flex" }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 36 36">
                <defs>
                  <radialGradient id="ig-grad" cx="30%" cy="107%" r="120%">
                    <stop offset="0%" stopColor="#fdf497"/>
                    <stop offset="10%" stopColor="#fdf497"/>
                    <stop offset="50%" stopColor="#fd5949"/>
                    <stop offset="68%" stopColor="#d6249f"/>
                    <stop offset="100%" stopColor="#285AEB"/>
                  </radialGradient>
                </defs>
                <rect width="36" height="36" rx="8" fill="url(#ig-grad)"/>
                <rect x="10" y="10" width="16" height="16" rx="4.5" fill="none" stroke="white" strokeWidth="1.8"/>
                <circle cx="18" cy="18" r="4.2" fill="none" stroke="white" strokeWidth="1.8"/>
                <circle cx="23.2" cy="12.8" r="1.1" fill="white"/>
              </svg>
            </a>
            {/* Facebook */}
            <a href="https://www.facebook.com/profile.php?id=61572163387466" target="_blank" rel="noopener noreferrer" aria-label="Facebook"
              className="hover:scale-110 transition-transform duration-200"
              style={{ display: "inline-flex" }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 36 36">
                <rect width="36" height="36" rx="8" fill="#1877F2"/>
                <path d="M20.5 18.5h-2V27h-3.5v-8.5H13V15h2v-2c0-2.8 1.4-4 4-4 .8 0 1.7.1 2.5.2V12h-1.5c-1.1 0-1.5.5-1.5 1.5V15h3l-.5 3.5z" fill="white"/>
              </svg>
            </a>
            {/* TikTok */}
            <a href="https://www.tiktok.com/@epic.travel.agent" target="_blank" rel="noopener noreferrer" aria-label="TikTok"
              className="hover:scale-110 transition-transform duration-200"
              style={{ display: "inline-flex" }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 36 36">
                <rect width="36" height="36" rx="8" fill="#010101"/>
                <path d="M22.5 9.5a4.2 4.2 0 0 0 3.5 3.5v2.8a6.9 6.9 0 0 1-3.5-1v5.2a5.3 5.3 0 1 1-5.3-5.3c.2 0 .5 0 .7.1v2.8a2.5 2.5 0 1 0 1.8 2.4V9.5h2.8z" fill="white"/>
                <path d="M24.8 11.2a4.2 4.2 0 0 0 1.2 1.8v-1.8h-1.2z" fill="#69C9D0"/>
                <path d="M22.5 9.5h-2.8v11.5a2.5 2.5 0 0 1-2.5 2.5 2.5 2.5 0 0 1-2.5-2.5 2.5 2.5 0 0 1 2.5-2.5V16a5.3 5.3 0 0 0-5.3 5.3 5.3 5.3 0 0 0 5.3 5.3 5.3 5.3 0 0 0 5.3-5.3V15c.9.6 2.1 1 3.5 1v-2.8a4.2 4.2 0 0 1-3.5-3.7z" fill="#EE1D52"/>
              </svg>
            </a>
          </div>
          <div className="flex gap-6">
            <Link href="/privacy-policy" className="hover:text-accent transition-colors">Privacy Policy</Link>
            <Link href="/terms-of-service" className="hover:text-accent transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}