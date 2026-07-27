import React, { useState } from 'react';
import { Phone, MessageSquare, Clock, MapPin, Settings, Menu, X, Car, Shield } from 'lucide-react';
import { BusinessConfig } from '../types';
import { createWhatsAppUrl } from '../utils/whatsapp';

interface HeaderProps {
  config: BusinessConfig;
  onOpenSettings: () => void;
  onOpenQuickBooking: () => void;
}

export const Header: React.FC<HeaderProps> = ({ config, onOpenSettings, onOpenQuickBooking }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const directWhatsAppUrl = createWhatsAppUrl(
    config.whatsappNumber,
    `Hello ${config.companyName}! I want to book a cab in Pune or ask about rates.`
  );

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md text-slate-900 shadow-xs border-b border-slate-200">
      {/* Top Banner for Quick Contact */}
      <div className="bg-amber-500 text-slate-950 px-4 py-1.5 text-xs sm:text-sm font-semibold">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="flex items-center gap-1.5 font-bold">
              <Clock className="w-3.5 h-3.5" />
              <span>24x7 Pune Cab Booking</span>
            </span>
            <span className="hidden md:inline text-slate-800">•</span>
            <span className="hidden md:flex items-center gap-1.5 text-slate-900">
              <Shield className="w-3.5 h-3.5 text-slate-900" />
              <span>Zero Surge Pricing • Verified Drivers • AC Clean Cabs</span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={`tel:${config.phoneNumber.replace(/[^0-9+]/g, '')}`}
              className="flex items-center gap-1 hover:underline font-bold"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call: {config.phoneNumber}</span>
            </a>
            <button
              onClick={onOpenSettings}
              className="text-slate-900 hover:text-black flex items-center gap-1 bg-amber-400 hover:bg-amber-300 px-2 py-0.5 rounded text-xs transition font-bold"
              title="Configure Business Details (WhatsApp Number, Address)"
            >
              <Settings className="w-3 h-3" />
              <span className="hidden sm:inline">Business Settings</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-xl bg-slate-900 text-amber-400 flex items-center justify-center font-black shadow-sm group-hover:scale-105 transition-transform">
            <Car className="w-6 h-6 stroke-[2.5]" />
          </div>
          <div>
            <div className="text-xl sm:text-2xl font-black tracking-tight text-slate-900 flex items-center gap-1">
              {config.companyName}
              <span className="text-emerald-700 text-xs px-2 py-0.5 rounded bg-emerald-50 border border-emerald-200 font-bold uppercase tracking-wider">
                Pune
              </span>
            </div>
            <p className="text-xs text-slate-500 hidden sm:block font-medium">
              Local, Outstation & Airport Taxis
            </p>
          </div>
        </a>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold text-slate-600">
          <a href="#booking" className="hover:text-emerald-700 transition-colors">
            Ride Estimator
          </a>
          <a href="#routes" className="hover:text-emerald-700 transition-colors">
            Popular Routes
          </a>
          <a href="#fleet" className="hover:text-emerald-700 transition-colors">
            Cab Fleet & Rates
          </a>
          <a href="#calculator" className="hover:text-emerald-700 transition-colors">
            Fare Calculator
          </a>
          <a href="#coverage" className="hover:text-emerald-700 transition-colors">
            Local Pickup Areas
          </a>
          <a href="#faqs" className="hover:text-emerald-700 transition-colors">
            FAQs
          </a>
        </nav>

        {/* Action Buttons */}
        <div className="hidden sm:flex items-center gap-3">
          <a
            href={directWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2 rounded-xl text-sm shadow-sm transition-all transform hover:-translate-y-0.5"
          >
            <MessageSquare className="w-4 h-4 fill-current" />
            <span>WhatsApp Booking</span>
          </a>
        </div>

        {/* Mobile menu toggle */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={directWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-emerald-600 text-white p-2 rounded-lg font-bold text-xs flex items-center gap-1 sm:hidden"
            title="Book on WhatsApp"
          >
            <MessageSquare className="w-4 h-4 fill-current" />
            <span>WhatsApp</span>
          </a>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-700 hover:text-slate-900 rounded-lg bg-slate-100 border border-slate-200"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-3 shadow-lg">
          <div className="grid grid-cols-1 gap-2 text-sm font-semibold">
            <a
              href="#booking"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg bg-slate-50 text-slate-800 hover:bg-amber-50 hover:text-amber-900 transition border border-slate-100"
            >
              🚖 Ride Estimator & WhatsApp Book
            </a>
            <a
              href="#routes"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg bg-slate-50 text-slate-800 hover:bg-amber-50 hover:text-amber-900 transition border border-slate-100"
            >
              🛣️ Popular Routes (Pune - Mumbai / Airport)
            </a>
            <a
              href="#fleet"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg bg-slate-50 text-slate-800 hover:bg-amber-50 hover:text-amber-900 transition border border-slate-100"
            >
              🚘 Fleet & Per-KM Rates
            </a>
            <a
              href="#calculator"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg bg-slate-50 text-slate-800 hover:bg-amber-50 hover:text-amber-900 transition border border-slate-100"
            >
              🧮 Interactive Fare Calculator
            </a>
            <a
              href="#coverage"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg bg-slate-50 text-slate-800 hover:bg-amber-50 hover:text-amber-900 transition border border-slate-100"
            >
              📍 Pune & PCMC Pickup Areas
            </a>
            <a
              href="#faqs"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg bg-slate-50 text-slate-800 hover:bg-amber-50 hover:text-amber-900 transition border border-slate-100"
            >
              ❓ Frequently Asked Questions
            </a>
          </div>

          <div className="pt-2 border-t border-slate-200 flex flex-col gap-2">
            <a
              href={directWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 rounded-xl text-center shadow-md"
            >
              <MessageSquare className="w-5 h-5 fill-current" />
              <span>Direct WhatsApp Dispatch Chat</span>
            </a>
            <a
              href={`tel:${config.phoneNumber.replace(/[^0-9+]/g, '')}`}
              className="w-full flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-900 font-bold py-2.5 rounded-xl text-center border border-slate-200"
            >
              <Phone className="w-4 h-4 text-emerald-600" />
              <span>Call Us: {config.phoneNumber}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
