import React, { useState } from 'react';
import { MessageSquare, X } from 'lucide-react';
import { BusinessConfig } from '../types';
import { createWhatsAppUrl } from '../utils/whatsapp';

interface FloatingWhatsAppProps {
  config: BusinessConfig;
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({ config }) => {
  const [showTooltip, setShowTooltip] = useState(true);

  const whatsappUrl = createWhatsAppUrl(
    config.whatsappNumber,
    `Hello ${config.companyName}! I want to book a cab in Pune / ask for rates.`
  );

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2 group">
      {/* Tooltip Popup */}
      {showTooltip && (
        <div className="bg-white border border-slate-200 text-slate-900 p-3 rounded-2xl shadow-xl max-w-xs text-xs relative animate-bounce">
          <button
            onClick={() => setShowTooltip(false)}
            className="absolute top-1.5 right-1.5 text-slate-400 hover:text-slate-600"
            title="Close hint"
          >
            <X className="w-3.5 h-3.5" />
          </button>
          <div className="flex items-center gap-2 font-bold text-emerald-700 mb-0.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>24x7 Pune Cab WhatsApp</span>
          </div>
          <p className="text-slate-600">
            Click here to chat directly with our dispatch manager on WhatsApp!
          </p>
        </div>
      )}

      {/* Floating Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="relative bg-emerald-600 hover:bg-emerald-700 text-white p-4 rounded-full shadow-xl transition-all transform hover:scale-110 flex items-center justify-center group-hover:ring-4 ring-emerald-500/20"
        title="Book Cab on WhatsApp"
      >
        <span className="absolute -inset-1 rounded-full bg-emerald-500 opacity-30 animate-ping pointer-events-none"></span>
        <MessageSquare className="w-7 h-7 fill-current relative z-10" />
      </a>
    </div>
  );
};
