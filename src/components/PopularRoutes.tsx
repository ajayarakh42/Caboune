import React from 'react';
import {
  Navigation,
  Clock,
  Car,
  MessageSquare,
  CheckCircle2,
  ShieldAlert,
  ArrowRight,
  Flame,
} from 'lucide-react';
import { POPULAR_ROUTES } from '../data/cabData';
import { BusinessConfig } from '../types';
import { createWhatsAppUrl, buildWhatsAppRouteMessage } from '../utils/whatsapp';

interface PopularRoutesProps {
  config: BusinessConfig;
}

export const PopularRoutes: React.FC<PopularRoutesProps> = ({ config }) => {
  return (
    <section id="routes" className="py-16 bg-slate-50 text-slate-900">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold uppercase tracking-wider mb-3">
            <Flame className="w-3.5 h-3.5 text-amber-600" />
            <span>Top Picked Pune Taxi Routes</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Popular Outstation & Airport Cab Fixed Packages
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2 font-normal">
            No bargaining required. Fixed transparent fares with verified drivers. Click any route to request instant booking confirmation on WhatsApp.
          </p>
        </div>

        {/* Route Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {POPULAR_ROUTES.map((route) => {
            const whatsappUrl = createWhatsAppUrl(
              config.whatsappNumber,
              buildWhatsAppRouteMessage(
                config.companyName,
                `${route.origin} ➔ ${route.destination}`,
                route.startingPrice,
                route.popularVehicle
              )
            );

            return (
              <div
                key={route.id}
                className="bg-white border border-slate-200/80 hover:border-slate-300 rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 hover:shadow-lg group relative"
              >
                {/* Badge if present */}
                {route.badge && (
                  <div className="absolute -top-3 right-5 bg-amber-500 text-slate-950 text-[11px] font-black px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                    {route.badge}
                  </div>
                )}

                <div>
                  {/* Category Tag */}
                  <div className="text-xs font-bold text-amber-700 uppercase tracking-wider mb-2">
                    {route.category}
                  </div>

                  {/* Title Origin -> Destination */}
                  <h3 className="text-lg font-black text-slate-900 group-hover:text-emerald-700 transition-colors flex items-center gap-2">
                    <Navigation className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{route.destination}</span>
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">Pickup: {route.origin}</p>

                  {/* Price & Duration Pill */}
                  <div className="my-4 p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                    <div>
                      <span className="text-xs text-slate-500 block font-medium">Starting From</span>
                      <span className="text-xl font-black text-emerald-700">
                        ₹{route.startingPrice.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-xs text-slate-500 block font-medium flex items-center gap-1 justify-end">
                        <Clock className="w-3 h-3 text-slate-400" />
                        <span>{route.estimatedTime}</span>
                      </span>
                      <span className="text-xs text-slate-800 font-semibold">{route.distanceKm} Kms Approx</span>
                    </div>
                  </div>

                  {/* Vehicle Tag */}
                  <div className="text-xs text-slate-600 mb-3 flex items-center gap-1.5">
                    <Car className="w-4 h-4 text-amber-600" />
                    <span>Recommended Vehicle: <strong className="text-slate-900">{route.popularVehicle}</strong></span>
                  </div>

                  {/* Highlights */}
                  <ul className="space-y-1.5 mb-6 text-xs text-slate-600">
                    {route.highlights.map((h, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom WhatsApp Button */}
                <div>
                  <p className="text-[10px] text-slate-500 mb-2 italic">
                    * {route.tollNote}
                  </p>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 text-xs transition shadow-sm"
                  >
                    <MessageSquare className="w-4 h-4 fill-current" />
                    <span>Book Route on WhatsApp</span>
                    <ArrowRight className="w-3.5 h-3.5" />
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
