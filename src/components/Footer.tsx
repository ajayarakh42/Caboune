import React from 'react';
import { Car, MapPin, Phone, Mail, Clock, MessageSquare, ShieldCheck, CreditCard, Settings } from 'lucide-react';
import { BusinessConfig } from '../types';
import { createWhatsAppUrl } from '../utils/whatsapp';

interface FooterProps {
  config: BusinessConfig;
  onOpenSettings: () => void;
}

export const Footer: React.FC<FooterProps> = ({ config, onOpenSettings }) => {
  const whatsappUrl = createWhatsAppUrl(
    config.whatsappNumber,
    `Hello ${config.companyName}! I want to book a cab.`
  );

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-12 border-b border-slate-800">
          
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-amber-500 flex items-center justify-center text-slate-950 font-black shadow-xs">
                <Car className="w-6 h-6 stroke-[2.5]" />
              </div>
              <span className="text-xl font-black text-white">{config.companyName}</span>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed font-normal">
              {config.tagline}. Operating 24x7 across all major localities in Pune and Pimpri Chinchwad with verified drivers, sanitized cabs, and instant WhatsApp booking.
            </p>

            <div className="pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2.5 rounded-xl text-xs transition shadow-sm"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>Open WhatsApp Dispatch</span>
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-extrabold text-amber-500 uppercase tracking-wider">
              Services & Fares
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <a href="#booking" className="hover:text-amber-400 transition">
                  🚖 Pune to Mumbai Airport Drop
                </a>
              </li>
              <li>
                <a href="#booking" className="hover:text-amber-400 transition">
                  ⛰️ Lonavala & Khandala Tour Cab
                </a>
              </li>
              <li>
                <a href="#booking" className="hover:text-amber-400 transition">
                  🍓 Mahabaleshwar Weekend Taxi
                </a>
              </li>
              <li>
                <a href="#calculator" className="hover:text-amber-400 transition">
                  🧮 Interactive Fare Estimator
                </a>
              </li>
              <li>
                <a href="#fleet" className="hover:text-amber-400 transition">
                  🚘 Hatchback, Sedan & SUV Rates
                </a>
              </li>
              <li>
                <a href="#coverage" className="hover:text-amber-400 transition">
                  📍 Hinjewadi & Viman Nagar Pickups
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact & Address */}
          <div className="lg:col-span-5 space-y-3">
            <h4 className="text-xs font-extrabold text-amber-500 uppercase tracking-wider">
              Pune Office & Business Details
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <span>{config.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-emerald-500 shrink-0" />
                <a href={`tel:${config.phoneNumber}`} className="hover:underline font-bold text-white">
                  {config.phoneNumber}
                </a>
                <span className="text-slate-600">/</span>
                <a href={`tel:${config.secondaryPhone}`} className="hover:underline text-slate-400">
                  {config.secondaryPhone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-500 shrink-0" />
                <span>{config.email}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-amber-500 shrink-0" />
                <span>Hours: {config.operatingHours}</span>
              </li>
              <li className="flex items-center gap-2.5 pt-1 text-slate-400">
                <ShieldCheck className="w-4 h-4 text-blue-400 shrink-0" />
                <span>GSTIN: <strong className="text-slate-200">{config.gstNumber}</strong> (Tax Invoices Provided)</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} {config.companyName}. All rights reserved.</p>

          <div className="flex items-center gap-4 flex-wrap">
            <div className="flex items-center gap-2 bg-slate-950 border border-slate-800 px-3 py-1.5 rounded-lg text-slate-300">
              <CreditCard className="w-3.5 h-3.5 text-amber-500" />
              <span>UPI • GPay • PhonePe • Cash • Cards</span>
            </div>

            <button
              onClick={onOpenSettings}
              className="text-slate-400 hover:text-amber-400 flex items-center gap-1 transition cursor-pointer"
            >
              <Settings className="w-3.5 h-3.5" />
              <span>Owner WhatsApp Config</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
