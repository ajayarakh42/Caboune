import React, { useState } from 'react';
import { Calculator, MapPin, Navigation, Car, MessageSquare, ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { BusinessConfig } from '../types';
import { PUNE_LOCALITIES, POPULAR_DESTINATIONS, VEHICLES } from '../data/cabData';
import { createWhatsAppUrl } from '../utils/whatsapp';

interface FareCalculatorProps {
  config: BusinessConfig;
}

export const FareCalculator: React.FC<FareCalculatorProps> = ({ config }) => {
  const [pickupLoc, setPickupLoc] = useState('Hinjewadi Phase 1, Pune');
  const [destLoc, setDestLoc] = useState('Mumbai International Airport (T2)');
  const [tripMode, setTripMode] = useState<'oneway' | 'roundtrip' | 'local8hr'>('oneway');
  const [customKm, setCustomKm] = useState<number>(155);

  // Auto-update estimated distance based on drop location
  const handleDestChange = (val: string) => {
    setDestLoc(val);
    const lower = val.toLowerCase();
    if (lower.includes('mumbai')) setCustomKm(155);
    else if (lower.includes('lonavala')) setCustomKm(70);
    else if (lower.includes('mahabaleshwar')) setCustomKm(125);
    else if (lower.includes('shirdi')) setCustomKm(185);
    else if (lower.includes('pune airport')) setCustomKm(35);
    else if (lower.includes('lavasa')) setCustomKm(60);
    else if (lower.includes('nashik')) setCustomKm(210);
    else if (lower.includes('alibaug')) setCustomKm(180);
    else if (lower.includes('kolhapur')) setCustomKm(230);
    else setCustomKm(100);
  };

  const calculateVehicleFare = (vehicleRate: number, localPkg: number) => {
    if (tripMode === 'local8hr') {
      return localPkg;
    }
    const dist = tripMode === 'roundtrip' ? Math.max(customKm * 2, 250) : customKm;
    return Math.round(dist * vehicleRate);
  };

  const getTollEstimate = () => {
    const lower = destLoc.toLowerCase();
    if (lower.includes('mumbai')) return 'Expressway Toll: ~₹320';
    if (lower.includes('lonavala')) return 'Expressway Toll: ~₹220';
    if (lower.includes('shirdi')) return 'Toll Plazas: ~₹250';
    return 'Tolls at actuals via FASTag';
  };

  return (
    <section id="calculator" className="py-16 bg-slate-50 text-slate-900 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4">
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold uppercase tracking-wider mb-3">
            <Calculator className="w-3.5 h-3.5 text-amber-600" />
            <span>Instant Fare Estimator</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Transparent Fare Estimator
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2 font-normal">
            Select your Pune pickup point and destination to see estimated fares across all car types before booking on WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls Column */}
          <div className="lg:col-span-5 bg-white border border-slate-200/80 shadow-sm p-6 rounded-2xl space-y-5">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3">
              <Navigation className="w-5 h-5 text-emerald-600" />
              <span>Trip Details</span>
            </h3>

            {/* Mode Select */}
            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">
                Trip Mode
              </label>
              <div className="grid grid-cols-3 gap-2 bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setTripMode('oneway')}
                  className={`py-2 px-2 rounded-lg transition ${
                    tripMode === 'oneway' ? 'bg-slate-900 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  One-Way
                </button>
                <button
                  type="button"
                  onClick={() => setTripMode('roundtrip')}
                  className={`py-2 px-2 rounded-lg transition ${
                    tripMode === 'roundtrip' ? 'bg-slate-900 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Round Trip
                </button>
                <button
                  type="button"
                  onClick={() => setTripMode('local8hr')}
                  className={`py-2 px-2 rounded-lg transition ${
                    tripMode === 'local8hr' ? 'bg-slate-900 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Local 8h/80k
                </button>
              </div>
            </div>

            {/* Pickup */}
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-amber-600" />
                <span>Pickup Area in Pune</span>
              </label>
              <input
                type="text"
                list="calc-pune-localities"
                value={pickupLoc}
                onChange={(e) => setPickupLoc(e.target.value)}
                placeholder="e.g. Hinjewadi, Baner, Wakad, Viman Nagar"
                className="w-full bg-slate-50 border border-slate-200 focus:border-amber-500 focus:bg-white text-slate-900 text-sm rounded-xl px-3 py-2.5 outline-none transition"
              />
              <datalist id="calc-pune-localities">
                {PUNE_LOCALITIES.map((loc, idx) => (
                  <option key={idx} value={loc} />
                ))}
              </datalist>
            </div>

            {/* Destination */}
            {tripMode !== 'local8hr' && (
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Destination</span>
                </label>
                <input
                  type="text"
                  list="calc-destinations"
                  value={destLoc}
                  onChange={(e) => handleDestChange(e.target.value)}
                  placeholder="e.g. Mumbai Airport, Lonavala, Shirdi"
                  className="w-full bg-slate-50 border border-slate-200 focus:border-amber-500 focus:bg-white text-slate-900 text-sm rounded-xl px-3 py-2.5 outline-none transition"
                />
                <datalist id="calc-destinations">
                  {POPULAR_DESTINATIONS.map((dest, idx) => (
                    <option key={idx} value={dest} />
                  ))}
                </datalist>
              </div>
            )}

            {/* Custom Distance Slider if needed */}
            {tripMode !== 'local8hr' && (
              <div>
                <div className="flex justify-between text-xs text-slate-600 mb-1">
                  <span>Approx Distance (Km):</span>
                  <span className="font-bold text-emerald-700">{customKm} Kms</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="400"
                  step="5"
                  value={customKm}
                  onChange={(e) => setCustomKm(Number(e.target.value))}
                  className="w-full accent-slate-900 cursor-pointer"
                />
              </div>
            )}

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-1">
              <div className="flex justify-between text-slate-700">
                <span>Toll Guide:</span>
                <span className="text-emerald-800 font-semibold">{getTollEstimate()}</span>
              </div>
              <div className="flex justify-between text-slate-500 text-[11px]">
                <span>Driver Allowance:</span>
                <span>Included for day trips</span>
              </div>
            </div>
          </div>

          {/* Results Comparison Grid */}
          <div className="lg:col-span-7 space-y-4">
            <h3 className="text-base font-bold text-slate-900 flex items-center justify-between">
              <span>Car Comparison Matrix</span>
              <span className="text-xs text-slate-500 font-normal">
                Estimated for {tripMode === 'local8hr' ? 'Local 8hr/80km' : `${customKm} km (${tripMode})`}
              </span>
            </h3>

            <div className="space-y-3">
              {VEHICLES.map((vehicle) => {
                const fare = calculateVehicleFare(vehicle.ratePerKm, vehicle.localPackage8hr80km);
                const msg = `Hello ${config.companyName}! 🚖\nI want to book *${vehicle.name} (${vehicle.category})* for *${pickupLoc}* to *${destLoc}* (${tripMode}). Estimated base fare: ₹${fare.toLocaleString('en-IN')}. Please confirm driver availability.`;
                const whatsappUrl = createWhatsAppUrl(config.whatsappNumber, msg);

                return (
                  <div
                    key={vehicle.id}
                    className="bg-white border border-slate-200/80 hover:border-slate-300 p-4 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition shadow-2xs"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center shrink-0 text-slate-900 font-bold">
                        <Car className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-slate-900 flex items-center gap-2">
                          <span>{vehicle.name}</span>
                          <span className="text-[10px] bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded border border-emerald-200 font-semibold">
                            {vehicle.category}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {vehicle.seatingCapacity} Pax • ₹{vehicle.ratePerKm}/km
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-4">
                      <div className="text-left sm:text-right">
                        <span className="text-xs text-slate-500 block">Est. Base Fare</span>
                        <span className="text-lg font-black text-emerald-700">
                          ₹{fare.toLocaleString('en-IN')}
                        </span>
                      </div>

                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-3.5 py-2.5 rounded-xl flex items-center gap-1.5 transition shadow-sm shrink-0"
                      >
                        <MessageSquare className="w-3.5 h-3.5 fill-current" />
                        <span>Book on WA</span>
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
