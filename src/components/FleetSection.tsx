import React from 'react';
import { Users, Briefcase, Car, Check, MessageSquare, ShieldCheck, Sparkles } from 'lucide-react';
import { VEHICLES } from '../data/cabData';
import { BusinessConfig } from '../types';
import { createWhatsAppUrl, buildWhatsAppGeneralQueryMessage } from '../utils/whatsapp';

interface FleetSectionProps {
  config: BusinessConfig;
}

export const FleetSection: React.FC<FleetSectionProps> = ({ config }) => {
  return (
    <section id="fleet" className="py-16 bg-white text-slate-900 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold uppercase tracking-wider mb-3">
            <Car className="w-3.5 h-3.5 text-amber-600" />
            <span>Well Maintained AC Fleet</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Choose Your Ride & Transparent Per-KM Rates
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2 font-normal">
            Whether you need a budget hatchback for city errands, an executive Sedan for Mumbai transfers, or an Innova Crysta for outstation luxury, we have the right cab for you.
          </p>
        </div>

        {/* Fleet Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {VEHICLES.map((vehicle) => {
            const whatsappUrl = createWhatsAppUrl(
              config.whatsappNumber,
              buildWhatsAppGeneralQueryMessage(
                config.companyName,
                `Booking inquiry for ${vehicle.name} (${vehicle.category}) @ ₹${vehicle.ratePerKm}/km`
              )
            );

            return (
              <div
                key={vehicle.id}
                className="bg-white border border-slate-200/80 hover:border-slate-300 rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:shadow-lg group"
              >
                {/* Vehicle Image Banner */}
                <div className="relative h-48 bg-slate-100 overflow-hidden">
                  <img
                    src={vehicle.image}
                    alt={vehicle.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />

                  <div className="absolute top-3 left-3 bg-amber-500 text-slate-950 font-black text-xs px-2.5 py-1 rounded-lg uppercase tracking-wider shadow-2xs">
                    {vehicle.category}
                  </div>

                  <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-md border border-slate-200 text-emerald-800 font-extrabold text-xs px-3 py-1 rounded-lg shadow-2xs">
                    ₹{vehicle.ratePerKm}/km
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-black text-slate-900 group-hover:text-emerald-700 transition-colors">
                      {vehicle.name}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">{vehicle.models}</p>

                    {/* Capacity Specs */}
                    <div className="flex items-center gap-4 my-4 py-2 px-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 font-medium">
                      <div className="flex items-center gap-1.5">
                        <Users className="w-4 h-4 text-amber-600" />
                        <span>{vehicle.seatingCapacity} Passengers</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Briefcase className="w-4 h-4 text-amber-600" />
                        <span>{vehicle.luggageCapacity} Bags</span>
                      </div>
                    </div>

                    {/* Pricing Pill */}
                    <div className="bg-slate-50 border border-slate-200 p-3 rounded-xl mb-4 space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-500">Outstation Rate:</span>
                        <span className="text-emerald-700 font-bold">₹{vehicle.ratePerKm} / km</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-500">Local (8hr / 80km):</span>
                        <span className="text-slate-900 font-bold">
                          ₹{vehicle.localPackage8hr80km.toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>

                    {/* Features List */}
                    <div className="space-y-1.5 mb-4 text-xs text-slate-600">
                      {vehicle.features.map((feat, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>

                    <p className="text-[11px] text-slate-600 mb-6 bg-slate-50 p-2.5 rounded-lg border border-slate-200/80">
                      <strong>Best For:</strong> {vehicle.recommendedFor}
                    </p>
                  </div>

                  {/* WhatsApp Booking */}
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 text-xs transition shadow-sm"
                  >
                    <MessageSquare className="w-4 h-4 fill-current" />
                    <span>Inquire {vehicle.name} on WhatsApp</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
