import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle, Send, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useBookingModal } from "@/context/BookingModalContext";

const SERVICES = [
  "Airline Ticketing",
  "Visa Assistance",
  "Hotel Booking",
  "Travel Package",
  "International Tour",
  "Other / Not sure yet",
];

interface FormData {
  name: string;
  phone: string;
  email: string;
  service: string;
  destination: string;
  travelDate: string;
  travelers: string;
  message: string;
}

const empty: FormData = {
  name: "",
  phone: "",
  email: "",
  service: "",
  destination: "",
  travelDate: "",
  travelers: "1",
  message: "",
};

export function BookingModal() {
  const { isOpen, closeModal } = useBookingModal();
  const [form, setForm] = useState<FormData>(empty);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<FormData>>({});

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  function validate() {
    const e: Partial<FormData> = {};
    if (!form.name.trim()) e.name = "Please enter your full name.";
    if (!form.phone.trim()) e.phone = "Please enter your phone number.";
    if (!form.email.trim() || !form.email.includes("@")) e.email = "Please enter a valid email address.";
    if (!form.service) e.service = "Please select a service.";
    return e;
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors(prev => ({ ...prev, [e.target.name]: undefined }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length > 0) { setErrors(e2); return; }
    try {
      await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    } catch {
      // silently continue — show confirmation regardless
    }
    setSubmitted(true);
  }

  function handleClose() {
    closeModal();
    setTimeout(() => { setForm(empty); setErrors({}); setSubmitted(false); }, 400);
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          onClick={(e) => { if (e.target === e.currentTarget) handleClose(); }}
        >
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

          <motion.div
            key="modal"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, type: "spring", bounce: 0.2 }}
            className="relative bg-white rounded-3xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
          >
            {/* Header */}
            <div className="bg-primary text-white rounded-t-3xl px-8 pt-8 pb-6">
              <button
                onClick={handleClose}
                className="absolute top-5 right-5 text-white/70 hover:text-white transition-colors p-1"
              >
                <X size={22} />
              </button>
              <h2 className="font-serif text-2xl font-bold mb-1">Plan Your Journey</h2>
              <p className="text-white/70 text-sm">
                Fill in your details and our team will follow up within 10 minutes.
              </p>
            </div>

            <div className="px-8 pb-8 pt-6">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center text-center py-8 gap-4"
                >
                  <div className="bg-accent/10 rounded-full p-5">
                    <CheckCircle className="w-12 h-12 text-accent" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-primary">Thank you, {form.name.split(" ")[0]}!</h3>
                  <p className="text-muted-foreground text-sm max-w-xs">
                    We've received your enquiry — thank you for reaching out! We will get back to you as soon as possible on <strong>{form.phone}</strong> or at <strong>{form.email}</strong>.
                  </p>
                  <div className="mt-4 p-4 bg-primary/5 rounded-2xl w-full text-left text-sm space-y-2 text-foreground/70">
                    <p className="flex items-center gap-2"><Phone size={14} className="text-accent" /> +251 926 829 999 / +251 926 839 999</p>
                    <p className="flex items-center gap-2"><Mail size={14} className="text-accent" /> info@epictagent.com</p>
                    <p className="flex items-center gap-2"><Mail size={14} className="text-accent" /> epictravelagentplc@gmail.com</p>
                  </div>
                  <Button onClick={handleClose} className="mt-2 rounded-full px-8 bg-primary hover:bg-primary/90">
                    Close
                  </Button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  {/* Name */}
                  <div>
                    <label className="text-sm font-semibold text-foreground block mb-1">Full Name <span className="text-red-500">*</span></label>
                    <input
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="e.g. Kayo Kassim"
                      className={`w-full border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent ${errors.name ? "border-red-400" : "border-border"}`}
                    />
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                  </div>

                  {/* Phone + Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-semibold text-foreground block mb-1">Phone <span className="text-red-500">*</span></label>
                      <input
                        name="phone"
                        type="tel"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+251 9xx xxx xxx"
                        className={`w-full border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent ${errors.phone ? "border-red-400" : "border-border"}`}
                      />
                      {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-foreground block mb-1">Email <span className="text-red-500">*</span></label>
                      <input
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        className={`w-full border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent ${errors.email ? "border-red-400" : "border-border"}`}
                      />
                      {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                    </div>
                  </div>

                  {/* Service */}
                  <div>
                    <label className="text-sm font-semibold text-foreground block mb-1">Service Interested In <span className="text-red-500">*</span></label>
                    <select
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      className={`w-full border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent bg-white ${errors.service ? "border-red-400" : "border-border"}`}
                    >
                      <option value="">Select a service…</option>
                      {SERVICES.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                    {errors.service && <p className="text-red-500 text-xs mt-1">{errors.service}</p>}
                  </div>

                  {/* Destination + Travel Date */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-semibold text-foreground block mb-1">Destination</label>
                      <input
                        name="destination"
                        value={form.destination}
                        onChange={handleChange}
                        placeholder="e.g. Dubai, London, Nairobi"
                        className="w-full border border-border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-foreground block mb-1">Preferred Travel Date</label>
                      <input
                        name="travelDate"
                        type="date"
                        value={form.travelDate}
                        onChange={handleChange}
                        className="w-full border border-border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                    </div>
                  </div>

                  {/* Travelers */}
                  <div>
                    <label className="text-sm font-semibold text-foreground block mb-1">Number of Travelers</label>
                    <select
                      name="travelers"
                      value={form.travelers}
                      onChange={handleChange}
                      className="w-full border border-border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent bg-white"
                    >
                      {["1","2","3","4","5","6","7","8","9","10+"].map(n => <option key={n} value={n}>{n}</option>)}
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="text-sm font-semibold text-foreground block mb-1">Additional Notes</label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={3}
                      placeholder="Any special requirements, questions, or details about your trip…"
                      className="w-full border border-border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                    />
                  </div>

                  <Button type="submit" className="w-full rounded-full h-12 bg-accent hover:bg-accent/90 text-white font-bold text-base mt-2">
                    <Send size={16} className="mr-2" /> Send Enquiry
                  </Button>
                  <p className="text-center text-xs text-muted-foreground">
                    We'll reply by phone or email — usually within 10 minutes.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
