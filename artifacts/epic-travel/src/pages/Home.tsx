import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Plane, Compass, Building, Briefcase, Globe, Star, ArrowRight, ShieldCheck, Clock, Award, MapPin } from "lucide-react";
import { useBookingModal } from "@/context/BookingModalContext";
import office1 from "@assets/WhatsApp_Image_2026-06-19_at_9.35.48_AM_(7)_1781876326897.jpeg";
import office2 from "@assets/WhatsApp_Image_2026-06-19_at_9.35.48_AM_(4)_1781876326905.jpeg";
import office3 from "@assets/WhatsApp_Image_2026-06-19_at_9.35.48_AM_(2)_1781876326908.jpeg";
import office4 from "@assets/WhatsApp_Image_2026-06-19_at_9.35.48_AM_(1)_1781876326910.jpeg";
import office5 from "@assets/WhatsApp_Image_2026-06-19_at_9.35.48_AM_(5)_1781876326904.jpeg";
import office6 from "@assets/WhatsApp_Image_2026-06-19_at_9.35.48_AM_1781876326911.jpeg";

export default function Home() {
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.2], [0, 100]);
  const { openModal } = useBookingModal();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  const services = [
    {
      title: "Airline Ticketing",
      icon: <Plane className="h-8 w-8 text-accent" />,
      description: "Seamless bookings with global carriers for the best routes and rates."
    },
    {
      title: "Visa Assistance",
      icon: <Briefcase className="h-8 w-8 text-accent" />,
      description: "Expert guidance through complex visa applications for stress-free approvals."
    },
    {
      title: "Hotel Booking",
      icon: <Building className="h-8 w-8 text-accent" />,
      description: "From luxury resorts to boutique stays, we secure your perfect accommodation."
    },
    {
      title: "Travel Packages",
      icon: <Compass className="h-8 w-8 text-accent" />,
      description: "Curated itineraries designed to immerse you in your destination's culture."
    },
    {
      title: "International Tours",
      icon: <Globe className="h-8 w-8 text-accent" />,
      description: "Guided explorations across continents, ensuring safe and memorable adventures."
    }
  ];

  return (
    <div className="min-h-screen bg-background overflow-hidden">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen overflow-hidden">
        {/* Background image */}
        <motion.div 
          className="absolute inset-0 z-0"
          style={{ y: heroY, opacity: heroOpacity }}
        >
          <div className="absolute inset-0 bg-primary/50 z-10" />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/40 via-primary/20 to-primary/60 z-10" />
          <img 
            src="/images/hero.png" 
            alt="Beautiful tropical destination" 
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Content: pt clears the fixed navbar, pb clears the wave */}
        <div className="relative z-30 pt-36 pb-36 px-6 text-center">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="inline-block py-1 px-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white text-sm font-medium tracking-widest uppercase mb-6">
                Epic Travel Agent PLC
              </span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white mb-6 leading-tight drop-shadow-lg"
            >
              The world is <br />
              <span className="italic text-accent drop-shadow-[0_2px_16px_rgba(0,0,0,0.9)] [text-shadow:0_2px_8px_rgba(0,0,0,0.8),0_0_30px_rgba(0,0,0,0.6)]">within reach</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-10 font-light"
            >
              Your satisfaction is our priority. Experience the quiet confidence of a travel agency that has sent thousands safely around the globe.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Button size="lg" onClick={openModal} className="bg-accent text-white font-bold rounded-full px-10 h-14 text-base w-full sm:w-auto shadow-xl hover:shadow-2xl hover:bg-accent/90 transition-all hover:-translate-y-1">
                Start Your Journey
              </Button>
              <Button size="lg" onClick={() => document.getElementById('destinations')?.scrollIntoView({ behavior: 'smooth' })} className="bg-white text-primary font-bold rounded-full px-10 h-14 text-base w-full sm:w-auto shadow-xl hover:bg-white/90 transition-all hover:-translate-y-1">
                Explore Destinations
              </Button>
            </motion.div>
          </div>
        </div>

        {/* Wave Divider */}
        <div className="relative w-full overflow-hidden z-20 -mt-1">
          <svg className="block w-full h-[60px] md:h-[100px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,121.22,192.17,105.74,236.4,94.38,281.07,75.04,321.39,56.44Z" className="fill-background"></path>
          </svg>
        </div>
      </section>

      {/* Airline Partners Strip */}
      <section className="bg-white border-y border-border/40 py-6 overflow-hidden">
        <p className="text-center text-xs font-bold text-muted-foreground/60 uppercase tracking-widest mb-5">Our Airline Partners</p>
        <div className="relative w-full overflow-hidden">
          <div className="flex items-center gap-12 animate-marquee w-max">
            {[
              { code: "EK", name: "Emirates",           domain: "emirates.com" },
              { code: "ET", name: "Ethiopian Airlines", domain: "ethiopianairlines.com" },
              { code: "QR", name: "Qatar Airways",      domain: "qatarairways.com" },
              { code: "SV", name: "Saudia",             domain: "saudia.com" },
              { code: "MS", name: "EgyptAir",           domain: "egyptair.com" },
              { code: "FZ", name: "flydubai",           domain: "flydubai.com" },
              { code: "TK", name: "Turkish Airlines",   domain: "turkishairlines.com" },
              { code: "G9", name: "Air Arabia",         domain: "airarabia.com" },
              { code: "EY", name: "Etihad Airways",     domain: "etihad.com" },
              { code: "KQ", name: "Kenya Airways",      domain: "kenya-airways.com" },
              { code: "EK", name: "Emirates",           domain: "emirates.com" },
              { code: "ET", name: "Ethiopian Airlines", domain: "ethiopianairlines.com" },
              { code: "QR", name: "Qatar Airways",      domain: "qatarairways.com" },
              { code: "SV", name: "Saudia",             domain: "saudia.com" },
              { code: "MS", name: "EgyptAir",           domain: "egyptair.com" },
              { code: "FZ", name: "flydubai",           domain: "flydubai.com" },
              { code: "TK", name: "Turkish Airlines",   domain: "turkishairlines.com" },
              { code: "G9", name: "Air Arabia",         domain: "airarabia.com" },
              { code: "EY", name: "Etihad Airways",     domain: "etihad.com" },
              { code: "KQ", name: "Kenya Airways",      domain: "kenya-airways.com" },
            ].map((airline, i) => (
              <div key={i} className="flex flex-col items-center gap-2 shrink-0 group">
                <div className="h-14 w-24 flex items-center justify-center">
                  <img
                    src={`https://www.gstatic.com/flights/airline_logos/70px/${airline.code}.png`}
                    alt={airline.name}
                    className="max-h-12 max-w-[88px] object-contain transition-transform duration-300 group-hover:scale-110"
                    onError={(e) => {
                      const img = e.target as HTMLImageElement;
                      if (!img.dataset.fallback) {
                        img.dataset.fallback = "1";
                        img.src = `https://images.kiwi.com/airlines/64/${airline.code}.png`;
                      } else {
                        img.style.display = "none";
                      }
                    }}
                  />
                </div>
                <span className="text-[10px] font-medium text-muted-foreground/60 group-hover:text-primary transition-colors whitespace-nowrap">{airline.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust / About Section */}
      <section id="about" className="pt-20 md:pt-24 pb-10 bg-background">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-sm font-bold text-accent uppercase tracking-widest mb-4">Our Promise</h2>
              <h3 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6 leading-tight">
                First-class service,<br />global expertise.
              </h3>
              <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                Based in the heart of Addis Ababa, Epic Travel Agent PLC provides a sanctuary of reliability in the complex world of international travel. We treat every itinerary with the precision of a pilot and the care of a concierge.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-10">
                <div className="flex items-start gap-4">
                  <div className="bg-primary/5 p-3 rounded-full text-primary shrink-0">
                    <ShieldCheck size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground mb-1">Trusted Partner</h4>
                    <p className="text-sm text-muted-foreground">Thousands of secure, successful journeys managed.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-primary/5 p-3 rounded-full text-primary shrink-0">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground mb-1">24/7 Support</h4>
                    <p className="text-sm text-muted-foreground">We are always available when you need us most.</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-primary/10 rounded-[2rem] transform translate-x-4 translate-y-4 -z-10" />
              <img 
                src={office1} 
                alt="Epic Travel Agent PLC office, Addis Ababa" 
                className="w-full h-auto rounded-[2rem] shadow-2xl object-cover aspect-[4/3] md:aspect-auto"
              />
              
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl flex items-center gap-4 max-w-xs border border-border/50">
                <div className="bg-accent/10 p-3 rounded-full text-accent shrink-0">
                  <Award size={32} />
                </div>
                <div>
                  <p className="font-serif font-bold text-lg text-primary leading-tight">Excellence</p>
                  <p className="text-sm text-muted-foreground leading-tight mt-1">Your satisfaction is our priority.</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="pt-10 pb-20 md:pb-24 bg-muted/30 relative">
        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-sm font-bold text-accent uppercase tracking-widest mb-4">What We Do</h2>
            <h3 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">Comprehensive Travel Solutions</h3>
            <p className="text-muted-foreground text-lg">
              From business trips to leisure vacations, our comprehensive suite of services covers every aspect of your journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-border/50 hover:shadow-xl transition-all duration-300 group hover:-translate-y-1"
              >
                <div className="bg-primary/5 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-300">
                  {React.cloneElement(service.icon, { className: "h-8 w-8 text-primary group-hover:text-white transition-colors" })}
                </div>
                <h4 className="text-xl font-bold text-foreground mb-3 font-serif">{service.title}</h4>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="bg-primary p-8 rounded-2xl shadow-lg flex flex-col justify-center items-center text-center group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay" />
              <h4 className="text-2xl font-bold text-white mb-4 font-serif relative z-10">Ready to plan?</h4>
              <Button onClick={openModal} className="bg-accent hover:bg-accent/90 text-primary font-bold rounded-full w-full relative z-10">
                Contact Us Today <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Destinations Showcase */}
      <section id="destinations" className="py-20 md:py-24 bg-primary text-white overflow-hidden relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary-foreground/10 via-primary to-primary" />
        
        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-sm font-bold text-accent uppercase tracking-widest mb-4">Destinations</h2>
              <h3 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">Discover the extraordinary</h3>
              <p className="text-white/70 text-lg">
                Whether you seek the vast plains of Africa or the pulsing energy of modern metropolises, we hold the key.
              </p>
            </div>
            <Button variant="outline" onClick={openModal} className="border-white/30 text-white hover:bg-white/10 rounded-full">
              View All Packages
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { img: "/images/africa.png", title: "African Safaris", subtitle: "Wild & Untamed" },
              { img: "/images/city.png", title: "Global Metropolises", subtitle: "Modern Marvels" },
              { img: "/images/ocean.png", title: "Tropical Retreats", subtitle: "Serene Escapes" }
            ].map((dest, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                className="group relative rounded-2xl overflow-hidden aspect-[3/4] cursor-pointer"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent z-10 opacity-80 group-hover:opacity-100 transition-opacity duration-500" />
                <img 
                  src={dest.img} 
                  alt={dest.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute bottom-0 left-0 w-full p-8 z-20 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-accent font-medium text-sm mb-2">{dest.subtitle}</p>
                  <h4 className="text-2xl font-serif font-bold text-white">{dest.title}</h4>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CEO Message / Testimonial style */}
      <section className="py-20 md:py-24 bg-background relative">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="bg-muted/40 rounded-[3rem] p-10 md:p-20 relative border border-border">
            <div className="absolute -top-8 -right-8 text-accent/20">
              <Star className="w-40 h-40 fill-current" />
            </div>
            
            <div className="relative z-10">
              <svg className="w-12 h-12 text-accent mb-8" fill="currentColor" viewBox="0 0 32 32">
                <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z" />
              </svg>
              <h3 className="text-2xl md:text-4xl font-serif font-medium text-foreground leading-relaxed mb-10">
                "Our mission is to bridge distances and cultures, providing a seamless travel experience where the journey is as remarkable as the destination itself."
              </h3>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center font-serif text-xl font-bold text-primary">
                  AH
                </div>
                <div>
                  <p className="font-bold text-lg text-foreground">Abdurezack Hussien</p>
                  <p className="text-muted-foreground text-sm">CEO, Epic Travel Agent PLC</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 md:py-24 bg-muted/30">
        <div className="container mx-auto px-6 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto mb-14"
          >
            <h2 className="text-sm font-bold text-accent uppercase tracking-widest mb-4">What Clients Say</h2>
            <h3 className="text-4xl md:text-5xl font-serif font-bold text-foreground">Trusted by travellers worldwide</h3>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                quote: "Epic Travel made our Dubai trip completely stress-free. They handled everything — visas, tickets, hotel — and we just showed up and enjoyed. Highly recommended!",
                name: "Meron Tadesse",
                role: "Family Trip to Dubai",
                initials: "MT",
              },
              {
                quote: "I was nervous about my Schengen visa but the team guided me through every document. Got it approved first try. Professional and very patient staff.",
                name: "Yonas Bekele",
                role: "Business Travel, Germany",
                initials: "YB",
              },
              {
                quote: "Booked our honeymoon package through Epic Travel and it was perfect. The Maldives resort they recommended was beyond expectations. Thank you!",
                name: "Hana & Samuel",
                role: "Honeymoon Package",
                initials: "HS",
              },
            ].map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="bg-white rounded-3xl p-8 shadow-sm border border-border/50 flex flex-col gap-6"
              >
                <div className="flex gap-1">
                  {[...Array(5)].map((_, s) => (
                    <Star key={s} size={16} className="text-accent fill-accent" />
                  ))}
                </div>
                <p className="text-muted-foreground leading-relaxed text-sm flex-1">"{t.quote}"</p>
                <div className="flex items-center gap-3 pt-4 border-t border-border/40">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm shrink-0">
                    {t.initials}
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-foreground">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Office Gallery Section */}
      <section className="pt-10 pb-20 md:pb-24 bg-muted/20">
        <div className="container mx-auto px-6 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <h2 className="text-sm font-bold text-accent uppercase tracking-widest mb-4">Our Office</h2>
            <h3 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
              Visit us in Addis Ababa
            </h3>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              A modern, welcoming space on Bole Road — designed to make your travel planning comfortable and stress-free.
            </p>
            <div className="flex items-center justify-center gap-2 mt-4 text-sm text-muted-foreground">
              <MapPin size={15} className="text-accent" />
              <span>TIGIS BLDG 301 Bole Road, Infront of Dembel City Center, Addis Ababa</span>
            </div>
          </motion.div>

          {/* Photo Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
            {/* Large featured photo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="col-span-2 row-span-1 rounded-2xl overflow-hidden aspect-video group relative"
            >
              <img src={office1} alt="Epic Travel Agent PLC reception" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>

            {/* Side photo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="rounded-2xl overflow-hidden aspect-square group relative"
            >
              <img src={office3} alt="Epic Travel office entrance" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>

            {/* Bottom row */}
            {[
              { src: office5, alt: "Reception waiting area" },
              { src: office4, alt: "CEO office" },
              { src: office2, alt: "Reception desk" },
              { src: office6, alt: "Manager office", wide: true },
            ].map((photo, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 * (i + 1) }}
                className={`rounded-2xl overflow-hidden group relative ${"wide" in photo && photo.wide ? "col-span-2 md:col-span-3 aspect-video" : "aspect-square"}`}
              >
                <img src={photo.src} alt={photo.alt} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-24 bg-primary text-center px-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white to-transparent" />
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto relative z-10"
        >
          <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6">Ready to take off?</h2>
          <p className="text-white/80 text-lg mb-10">
            Visit our office in Addis Ababa or contact us today to begin planning your next epic journey.
          </p>
          <Button onClick={openModal} className="bg-accent hover:bg-accent/90 text-primary font-bold rounded-full px-10 h-16 text-lg shadow-xl hover:shadow-2xl transition-all hover:scale-105">
            Book Your Consultation
          </Button>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}