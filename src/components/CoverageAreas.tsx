import React from 'react';
import { MapPin, Navigation, CheckCircle2, MessageSquare } from 'lucide-react';
import { PUNE_LOCALITIES, POPULAR_DESTINATIONS } from '../data/cabData';
import { BusinessConfig } from '../types';
import { createWhatsAppUrl } from '../utils/whatsapp';

interface CoverageAreasProps {
  config: BusinessConfig;
}

export const CoverageAreas: React.FC<CoverageAreasProps> = ({ config }) => {
  return (
    <section id="coverage" className="py-16 bg-slate-50 text-slate-900 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4">
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold uppercase tracking-wider mb-3">
            <MapPin className="w-3.5 h-3.5 text-amber-600" />
            <span>24x7 Coverage Map</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Pickup Across All Pune & PCMC Neighborhoods
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2 font-normal">
            No matter where you reside in Pune or Pimpri Chinchwad, our cab arrives right at your doorstep.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Localities Card */}
          <div className="bg-white border border-slate-200/80 p-6 rounded-2xl shadow-2xs">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 mb-4 border-b border-slate-100 pb-3">
              <MapPin className="w-5 h-5 text-amber-600" />
              <span>Doorstep Pickup Localities in Pune & PCMC</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {PUNE_LOCALITIES.map((locality, idx) => {
                const whatsappUrl = createWhatsAppUrl(
                  config.whatsappNumber,
                  `Hello ${config.companyName}! I need a pickup cab from *${locality}*. Please send rates.`
                );

                return (
                  <a
                    key={idx}
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-slate-50 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-300 text-slate-700 hover:text-emerald-900 flex items-center justify-between transition group shadow-2xs"
                  >
                    <span className="font-semibold">{locality}</span>
                    <MessageSquare className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-600 fill-current" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Top Outstation Routes Grid */}
          <div className="bg-white border border-slate-200/80 p-6 rounded-2xl shadow-2xs">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 mb-4 border-b border-slate-100 pb-3">
              <Navigation className="w-5 h-5 text-emerald-600" />
              <span>Popular Outstation Destinations from Pune</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {POPULAR_DESTINATIONS.map((dest, idx) => {
                const whatsappUrl = createWhatsAppUrl(
                  config.whatsappNumber,
                  `Hello ${config.companyName}! I want to book a trip from Pune to *${dest}*. Please share details.`
                );

                return (
                  <a
                    key={idx}
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-slate-50 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-300 text-slate-700 hover:text-emerald-900 flex items-center justify-between transition group shadow-2xs"
                  >
                    <span className="font-semibold">{dest}</span>
                    <MessageSquare className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-600 fill-current" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
