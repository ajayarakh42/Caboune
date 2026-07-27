import React from 'react';
import { MessageSquare, Zap, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { BusinessConfig } from '../types';
import { createWhatsAppUrl, buildWhatsAppGeneralQueryMessage } from '../utils/whatsapp';

interface WhatsAppQuickBarProps {
  config: BusinessConfig;
}

export const WhatsAppQuickBar: React.FC<WhatsAppQuickBarProps> = ({ config }) => {
  const quickQueries = [
    {
      label: '✈️ Mumbai Airport Taxi Rate',
      query: 'Query Pune to Mumbai Airport (T2/T1) Taxi Fare & Availability',
    },
    {
      label: '⛰️ Lonavala Day Tour Package',
      query: 'Inquire Lonavala & Khandala 1-Day Cab Package Rates from Pune',
    },
    {
      label: '🍓 Mahabaleshwar Outstation Cab',
      query: 'Need Ertiga/Innova Cab rate for Pune to Mahabaleshwar 2-Day Tour',
    },
    {
      label: '🚘 Pune Local 8hr/80km Rental',
      query: 'I need an 8 Hours / 80 Kms Local Pune City Rental Cab',
    },
    {
      label: '🏢 Corporate GST Billing Invoice',
      query: 'Corporate Cab Requirement in Pune with GST Tax Invoice support',
    },
    {
      label: '🙏 Shirdi Sai Baba Temple Drop',
      query: 'Query Pune to Shirdi One-Way & Round-Trip Taxi Fares',
    },
  ];

  return (
    <section className="bg-white border-y border-slate-200 py-6 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0 border border-emerald-200">
              <MessageSquare className="w-5 h-5 fill-current" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <span>Fast WhatsApp Dispatch Manager</span>
                <span className="text-[10px] bg-emerald-100 text-emerald-800 font-extrabold px-2 py-0.5 rounded border border-emerald-200">
                  Avg Response: &lt;2 Mins
                </span>
              </h4>
              <p className="text-xs text-slate-500">
                Click any topic below to open WhatsApp with your pre-filled inquiry:
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-700 font-medium">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Direct WhatsApp: <strong>+{config.whatsappNumber}</strong></span>
          </div>
        </div>

        {/* Chips */}
        <div className="mt-4 flex flex-wrap gap-2">
          {quickQueries.map((item, idx) => {
            const url = createWhatsAppUrl(
              config.whatsappNumber,
              buildWhatsAppGeneralQueryMessage(config.companyName, item.query)
            );
            return (
              <a
                key={idx}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-slate-50 hover:bg-emerald-50 text-slate-800 hover:text-emerald-900 border border-slate-200 hover:border-emerald-300 px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all transform hover:-translate-y-0.5 shadow-2xs"
              >
                <Zap className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                <span>{item.label}</span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};
