import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { WhatsAppQuickBar } from './components/WhatsAppQuickBar';
import { PopularRoutes } from './components/PopularRoutes';
import { FleetSection } from './components/FleetSection';
import { FareCalculator } from './components/FareCalculator';
import { WhyUs } from './components/WhyUs';
import { CoverageAreas } from './components/CoverageAreas';
import { ReviewsSection } from './components/ReviewsSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { BusinessSettingsModal } from './components/BusinessSettingsModal';
import { DEFAULT_BUSINESS_CONFIG } from './data/cabData';
import { BusinessConfig } from './types';

export default function App() {
  const [config, setConfig] = useState<BusinessConfig>(() => {
    try {
      const saved = localStorage.getItem('pune_cabs_config');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (err) {
      console.error('Failed to load saved config:', err);
    }
    return DEFAULT_BUSINESS_CONFIG;
  });

  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const handleSaveConfig = (newConfig: BusinessConfig) => {
    setConfig(newConfig);
    try {
      localStorage.setItem('pune_cabs_config', JSON.stringify(newConfig));
    } catch (err) {
      console.error('Failed to save config:', err);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-amber-400 selection:text-slate-900">
      {/* Top Header */}
      <Header
        config={config}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onOpenQuickBooking={() => {
          const el = document.getElementById('booking');
          el?.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* Main Hero with Ride Estimator & WhatsApp Form */}
      <main>
        <Hero config={config} />

        {/* 1-Tap WhatsApp Preset Inquiry Bar */}
        <WhatsAppQuickBar config={config} />

        {/* Popular Packages (Pune-Mumbai Airport, Lonavala, Mahabaleshwar, Shirdi) */}
        <PopularRoutes config={config} />

        {/* Vehicle Fleet & Per-KM Rates */}
        <FleetSection config={config} />

        {/* Interactive Fare Estimator */}
        <FareCalculator config={config} />

        {/* Features & Corporate Billing */}
        <WhyUs config={config} />

        {/* Localities & Coverage Map */}
        <CoverageAreas config={config} />

        {/* Reviews */}
        <ReviewsSection config={config} />

        {/* FAQs */}
        <FaqSection config={config} />
      </main>

      {/* Footer */}
      <Footer config={config} onOpenSettings={() => setIsSettingsOpen(true)} />

      {/* Persistent Floating WhatsApp Action Button */}
      <FloatingWhatsApp config={config} />

      {/* Owner Settings Modal */}
      <BusinessSettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        config={config}
        onSave={handleSaveConfig}
      />
    </div>
  );
}
