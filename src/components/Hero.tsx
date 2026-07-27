import React, { useState } from 'react';
import {
  MessageSquare,
  MapPin,
  Calendar,
  Clock,
  Car,
  Users,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Star,
  Navigation,
} from 'lucide-react';
import { BusinessConfig, TripType } from '../types';
import { PUNE_LOCALITIES, POPULAR_DESTINATIONS, VEHICLES } from '../data/cabData';
import { createWhatsAppUrl, buildWhatsAppBookingMessage } from '../utils/whatsapp';

interface HeroProps {
  config: BusinessConfig;
}

export const Hero: React.FC<HeroProps> = ({ config }) => {
  const [tripType, setTripType] = useState<TripType>('outstation_oneway');
  const [pickup, setPickup] = useState('Hinjewadi Phase 1, Pune');
  const [drop, setDrop] = useState('Mumbai International Airport (T2)');
  const [date, setDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  });
  const [time, setTime] = useState('07:00');
  const [selectedVehicleId, setSelectedVehicleId] = useState('sedan');
  const [passengers, setPassengers] = useState(2);
  const [notes, setNotes] = useState('');

  const selectedVehicle = VEHICLES.find((v) => v.id === selectedVehicleId) || VEHICLES[0];

  // Quick estimation logic
  const calculateEstimatedFare = (): number => {
    if (tripType === 'local') {
      return selectedVehicle.localPackage8hr80km;
    }
    let distanceApprox = 155; // Default Pune to Mumbai
    const dropLower = drop.toLowerCase();
    if (dropLower.includes('lonavala')) distanceApprox = 70;
    else if (dropLower.includes('mahabaleshwar')) distanceApprox = 125;
    else if (dropLower.includes('shirdi')) distanceApprox = 185;
    else if (dropLower.includes('pune airport')) distanceApprox = 35;
    else if (dropLower.includes('lavasa')) distanceApprox = 60;
    else if (dropLower.includes('nashik')) distanceApprox = 210;
    else if (dropLower.includes('mumbai')) distanceApprox = 155;

    if (tripType === 'outstation_round') {
      distanceApprox = Math.max(distanceApprox * 2, 250); // Min 250km for roundtrip
    }

    return Math.round(distanceApprox * selectedVehicle.ratePerKm);
  };

  const estimatedFare = calculateEstimatedFare();

  const handleWhatsAppBooking = (e: React.FormEvent) => {
    e.preventDefault();

    const tripTypeLabels: Record<TripType, string> = {
      local: 'Pune Local City Rental (8 Hrs / 80 Kms)',
      outstation_oneway: 'Outstation One-Way Drop',
      outstation_round: 'Outstation Round Trip',
      airport: 'Airport Transfer (Pick / Drop)',
    };

    const message = buildWhatsAppBookingMessage(config.companyName, {
      tripType: tripTypeLabels[tripType],
      pickupLocation: pickup,
      dropLocation: drop,
      pickupDate: date,
      pickupTime: time,
      vehicleType: `${selectedVehicle.name} (${selectedVehicle.category})`,
      passengers,
      estimatedFare,
      additionalNotes: notes,
    });

    const url = createWhatsAppUrl(config.whatsappNumber, message);
    window.open(url, '_blank');
  };

  return (
    <section id="booking" className="relative bg-slate-50 text-slate-900 overflow-hidden pt-8 pb-16 lg:py-20 border-b border-slate-200">
      {/* Background Decor */}
      <div className="absolute inset-0 opacity-40 pointer-events-none bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px]"></div>
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-amber-200/30 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-emerald-200/30 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Value Prop & Trust */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-4 h-4 text-amber-600" />
              <span>Direct WhatsApp Business Booking</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-slate-900">
              Pune’s Most Trusted{' '}
              <span className="text-emerald-700">
                Local & Outstation
              </span>{' '}
              Cab Service
            </h1>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed font-normal">
              Travel comfortably with clean AC cabs, courteous local drivers, and zero hidden charges. From <strong>Pune to Mumbai Airport drops</strong> to <strong>Lonavala & Mahabaleshwar weekend tours</strong>, book instantly on WhatsApp.
            </p>

            {/* Quick Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
              <div className="bg-white border border-slate-200/80 p-3 rounded-xl flex items-center gap-2.5 shadow-2xs">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0 border border-emerald-100">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 font-medium">Booking</div>
                  <div className="text-xs font-bold text-slate-900">Instant WhatsApp</div>
                </div>
              </div>

              <div className="bg-white border border-slate-200/80 p-3 rounded-xl flex items-center gap-2.5 shadow-2xs">
                <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center shrink-0 border border-amber-100">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 font-medium">Fare Structure</div>
                  <div className="text-xs font-bold text-slate-900">Zero Night Surge</div>
                </div>
              </div>

              <div className="bg-white border border-slate-200/80 p-3 rounded-xl flex items-center gap-2.5 col-span-2 sm:col-span-1 shadow-2xs">
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center shrink-0 border border-blue-100">
                  <Star className="w-4 h-4 fill-current text-amber-500" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 font-medium">Customer Rating</div>
                  <div className="text-xs font-bold text-slate-900">4.9/5 (1,200+ Reviews)</div>
                </div>
              </div>
            </div>

            {/* Direct Quick WhatsApp Preset Chips */}
            <div className="pt-2">
              <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider mb-2">
                ⚡ Popular 1-Tap WhatsApp Inquiries:
              </p>
              <div className="flex flex-wrap gap-2">
                <a
                  href={createWhatsAppUrl(
                    config.whatsappNumber,
                    `Hello ${config.companyName}, what is the fare for Pune to Mumbai Airport (CSMIA T2) drop for tomorrow?`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-white hover:bg-emerald-50 text-slate-800 border border-slate-200 px-3 py-1.5 rounded-lg text-xs font-medium hover:border-emerald-300 transition shadow-2xs"
                >
                  <Navigation className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Pune ✈️ Mumbai Airport Drop</span>
                </a>
                <a
                  href={createWhatsAppUrl(
                    config.whatsappNumber,
                    `Hello ${config.companyName}, please send package details for Pune to Lonavala 1-day tour.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-white hover:bg-emerald-50 text-slate-800 border border-slate-200 px-3 py-1.5 rounded-lg text-xs font-medium hover:border-emerald-300 transition shadow-2xs"
                >
                  <Navigation className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Lonavala Day Package @ ₹2,100</span>
                </a>
                <a
                  href={createWhatsAppUrl(
                    config.whatsappNumber,
                    `Hello ${config.companyName}, I need an 8 hours / 80 km local Pune city rental cab.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-white hover:bg-emerald-50 text-slate-800 border border-slate-200 px-3 py-1.5 rounded-lg text-xs font-medium hover:border-emerald-300 transition shadow-2xs"
                >
                  <Navigation className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Local 8hr / 80km Pune Rental</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Ride Estimator & WhatsApp Form Card */}
          <div className="lg:col-span-6">
            <div className="bg-white border border-slate-200/80 rounded-2xl p-5 sm:p-6 shadow-xl shadow-slate-200/60 relative backdrop-blur-sm">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-5">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <Car className="w-5 h-5 text-emerald-600" />
                    <span>Quick Ride Estimator</span>
                  </h3>
                  <p className="text-xs text-slate-500">Calculate fare & send straight to WhatsApp</p>
                </div>
                <div className="flex items-center gap-1 bg-emerald-50 text-emerald-700 text-xs px-2.5 py-1 rounded-full border border-emerald-200 font-semibold">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span>WhatsApp Online</span>
                </div>
              </div>

              <form onSubmit={handleWhatsAppBooking} className="space-y-4">
                {/* Trip Type Tabs */}
                <div>
                  <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">
                    Select Trip Type
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200">
                    <button
                      type="button"
                      onClick={() => setTripType('outstation_oneway')}
                      className={`py-1.5 px-2 text-xs font-bold rounded-lg transition-all ${
                        tripType === 'outstation_oneway'
                          ? 'bg-slate-900 text-white shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      One-Way
                    </button>
                    <button
                      type="button"
                      onClick={() => setTripType('outstation_round')}
                      className={`py-1.5 px-2 text-xs font-bold rounded-lg transition-all ${
                        tripType === 'outstation_round'
                          ? 'bg-slate-900 text-white shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Round Trip
                    </button>
                    <button
                      type="button"
                      onClick={() => setTripType('airport')}
                      className={`py-1.5 px-2 text-xs font-bold rounded-lg transition-all ${
                        tripType === 'airport'
                          ? 'bg-slate-900 text-white shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Airport
                    </button>
                    <button
                      type="button"
                      onClick={() => setTripType('local')}
                      className={`py-1.5 px-2 text-xs font-bold rounded-lg transition-all ${
                        tripType === 'local'
                          ? 'bg-slate-900 text-white shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Local 8h
                    </button>
                  </div>
                </div>

                {/* Pickup & Drop Inputs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-amber-600" />
                      <span>Pickup in Pune</span>
                    </label>
                    <input
                      type="text"
                      list="pune-localities"
                      value={pickup}
                      onChange={(e) => setPickup(e.target.value)}
                      placeholder="e.g. Hinjewadi, Baner, Wakad"
                      className="w-full bg-slate-50 border border-slate-200 focus:border-amber-500 focus:bg-white text-slate-900 text-sm rounded-xl px-3 py-2 outline-none transition"
                      required
                    />
                    <datalist id="pune-localities">
                      {PUNE_LOCALITIES.map((loc, idx) => (
                        <option key={idx} value={loc} />
                      ))}
                    </datalist>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Destination / Drop</span>
                    </label>
                    <input
                      type="text"
                      list="popular-destinations"
                      value={drop}
                      onChange={(e) => setDrop(e.target.value)}
                      placeholder="e.g. Mumbai Airport, Lonavala"
                      className="w-full bg-slate-50 border border-slate-200 focus:border-amber-500 focus:bg-white text-slate-900 text-sm rounded-xl px-3 py-2 outline-none transition"
                      required
                    />
                    <datalist id="popular-destinations">
                      {POPULAR_DESTINATIONS.map((dest, idx) => (
                        <option key={idx} value={dest} />
                      ))}
                    </datalist>
                  </div>
                </div>

                {/* Date & Time */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-amber-600" />
                      <span>Pickup Date</span>
                    </label>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 focus:border-amber-500 focus:bg-white text-slate-900 text-xs sm:text-sm rounded-xl px-3 py-2 outline-none transition"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-amber-600" />
                      <span>Pickup Time</span>
                    </label>
                    <input
                      type="time"
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 focus:border-amber-500 focus:bg-white text-slate-900 text-xs sm:text-sm rounded-xl px-3 py-2 outline-none transition"
                      required
                    />
                  </div>
                </div>

                {/* Vehicle Choice */}
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1 flex items-center justify-between">
                    <span>Choose Vehicle</span>
                    <span className="text-emerald-700 text-xs font-bold">
                      {selectedVehicle.seatingCapacity} Pax | {selectedVehicle.luggageCapacity} Luggage
                    </span>
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {VEHICLES.map((v) => (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => setSelectedVehicleId(v.id)}
                        className={`p-2.5 rounded-xl border text-left transition-all relative ${
                          selectedVehicleId === v.id
                            ? 'bg-amber-50 border-amber-500 text-slate-900 ring-1 ring-amber-500'
                            : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-300 hover:text-slate-900'
                        }`}
                      >
                        <div className="text-xs font-bold text-slate-900 truncate">{v.name}</div>
                        <div className="text-[11px] text-emerald-700 font-semibold">
                          ₹{v.ratePerKm}/km
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Estimated Fare Display */}
                <div className="bg-slate-50 border border-slate-200 p-3.5 rounded-xl flex items-center justify-between">
                  <div>
                    <span className="text-xs text-slate-500 block font-medium">Estimated Base Fare:</span>
                    <span className="text-xl sm:text-2xl font-black text-emerald-700">
                      ₹{estimatedFare.toLocaleString('en-IN')}
                    </span>
                    <span className="text-[10px] text-slate-500 block">
                      {tripType === 'local'
                        ? 'For 8 Hrs / 80 Kms package'
                        : 'Excludes toll plaza charges if applicable'}
                    </span>
                  </div>

                  <div className="text-right">
                    <span className="inline-block bg-emerald-100 text-emerald-800 text-xs px-2 py-0.5 rounded font-bold border border-emerald-200">
                      Guaranteed AC
                    </span>
                    <span className="text-xs text-slate-500 block mt-0.5">Verified Driver</span>
                  </div>
                </div>

                {/* Big WhatsApp CTA Button */}
                <button
                  type="submit"
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-black py-3.5 px-4 rounded-xl shadow-md transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2 text-base"
                >
                  <MessageSquare className="w-5 h-5 fill-current" />
                  <span>BOOK NOW VIA WHATSAPP</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
                <p className="text-[11px] text-center text-slate-500">
                  Clicking opens your WhatsApp directly with booking details pre-formatted.
                </p>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
