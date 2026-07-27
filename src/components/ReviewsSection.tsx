import React from 'react';
import { Star, Quote, CheckCircle2, MessageSquare } from 'lucide-react';
import { REVIEWS } from '../data/cabData';
import { BusinessConfig } from '../types';
import { createWhatsAppUrl } from '../utils/whatsapp';

interface ReviewsSectionProps {
  config: BusinessConfig;
}

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({ config }) => {
  return (
    <section className="py-16 bg-white text-slate-900 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4">
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold uppercase tracking-wider mb-3">
            <Star className="w-3.5 h-3.5 fill-current text-amber-500" />
            <span>Customer Reviews</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Loved by Pune Residents & Travelers
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2 font-normal">
            Read authentic feedback from IT professionals, families, and frequent airport commuters who rely on {config.companyName}.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {REVIEWS.map((review) => (
            <div
              key={review.id}
              className="bg-white border border-slate-200/80 p-6 rounded-2xl flex flex-col justify-between hover:border-slate-300 transition shadow-2xs"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-[11px] text-slate-500 font-medium">{review.date}</span>
                </div>

                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic mb-4">
                  "{review.comment}"
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                    <span>{review.author}</span>
                    {review.verified && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" title="Verified Commuter" />
                    )}
                  </h4>
                  <p className="text-[11px] text-slate-500">{review.location}</p>
                </div>

                <span className="text-[10px] bg-slate-50 text-slate-700 font-semibold px-2.5 py-1 rounded-lg border border-slate-200">
                  {review.tripType}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Post Review or Inquiry CTA */}
        <div className="mt-10 text-center">
          <a
            href={createWhatsAppUrl(
              config.whatsappNumber,
              `Hello ${config.companyName}, I would like to book a cab based on your reviews!`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white border border-emerald-600 px-5 py-3 rounded-xl text-xs font-bold transition shadow-sm"
          >
            <MessageSquare className="w-4 h-4 fill-current" />
            <span>Join 1,000+ Happy Commuters - Book on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
};
