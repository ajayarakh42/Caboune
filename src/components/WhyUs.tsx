import React from 'react';
import {
  MessageSquare,
  ShieldCheck,
  UserCheck,
  Clock,
  Car,
  FileText,
  Award,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { SERVICE_HIGHLIGHTS } from '../data/cabData';
import { BusinessConfig } from '../types';
import { createWhatsAppUrl } from '../utils/whatsapp';

interface WhyUsProps {
  config: BusinessConfig;
}

export const WhyUs: React.FC<WhyUsProps> = ({ config }) => {
  return (
    <section className="py-16 bg-white text-slate-900 border-t border-slate-200 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold uppercase tracking-wider mb-3">
            <Award className="w-3.5 h-3.5 text-amber-600" />
            <span>Why Choose {config.companyName}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Built for Comfort, Reliability & Complete Safety
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2 font-normal">
            Whether you are catching an early 4 AM flight from Mumbai T2 or taking family to Mahabaleshwar, we ensure a stress-free travel experience.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICE_HIGHLIGHTS.map((item, index) => (
            <div
              key={index}
              className="bg-white border border-slate-200/80 p-6 rounded-2xl hover:border-slate-300 transition duration-300 shadow-2xs"
            >
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-4 border border-emerald-100 font-bold">
                {index === 0 && <MessageSquare className="w-6 h-6" />}
                {index === 1 && <ShieldCheck className="w-6 h-6" />}
                {index === 2 && <UserCheck className="w-6 h-6" />}
                {index === 3 && <Clock className="w-6 h-6" />}
                {index === 4 && <Car className="w-6 h-6" />}
                {index === 5 && <FileText className="w-6 h-6" />}
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>

        {/* Corporate Banner */}
        <div className="mt-12 bg-slate-50 border border-slate-200 p-6 md:p-8 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xs">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-amber-50 text-amber-900 text-xs font-bold uppercase mb-2 border border-amber-200">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>Corporate & IT Park Special</span>
            </div>
            <h3 className="text-xl font-bold text-slate-900">
              Need Regular Corporate Cab Services in Hinjewadi, Kharadi or Magarpatta?
            </h3>
            <p className="text-xs text-slate-600 mt-1 max-w-2xl">
              We offer monthly corporate tie-ups, executive airport pickups, GST invoices, and priority driver allocation for IT companies and businesses in Pune.
            </p>
          </div>

          <a
            href={createWhatsAppUrl(
              config.whatsappNumber,
              `Hello ${config.companyName}, I would like to inquire about Corporate Cab Services & Monthly GST Billing in Pune.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-6 rounded-xl text-sm transition shadow-sm shrink-0 flex items-center gap-2"
          >
            <MessageSquare className="w-4 h-4 fill-current" />
            <span>Corporate WhatsApp Inquiry</span>
          </a>
        </div>
      </div>
    </section>
  );
};
