import { useState } from 'react';
import type { FC } from 'react';
import { Calculator, Ship, RefreshCw } from 'lucide-react';
import { FinancingCalculator } from './FinancingCalculator';
import { ShippingEstimator } from './ShippingEstimator';
import { TradeInWizard } from './TradeInWizard';

interface BuyerToolsSectionProps {
  onPreFillQuote?: (serviceRequired: string, message: string) => void;
}

export const BuyerToolsSection: FC<BuyerToolsSectionProps> = ({ onPreFillQuote }) => {
  const [activeTab, setActiveTab] = useState<'financing' | 'shipping' | 'tradein'>('financing');

  const handleFinancingApply = (details: {
    equipment: string;
    price: number;
    downPayment: number;
    termMonths: number;
    interestRate: number;
    monthlyPayment: number;
  }) => {
    const serviceRequired = `Financing: ${details.equipment}`;
    const msg = `[COMMERCIAL FINANCING PRE-APPROVAL]
Equipment: ${details.equipment}
Purchase Price: $${details.price.toLocaleString()} USD
Down Payment: $${details.downPayment.toLocaleString()} USD
Financing Term: ${details.termMonths} Months @ ${details.interestRate}% APR
Est. Monthly Payment: $${details.monthlyPayment.toLocaleString()} / mo`;

    if (onPreFillQuote) {
      onPreFillQuote(serviceRequired, msg);
    }
    const el = document.getElementById('request-quote');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleShippingBook = (details: {
    destination: string;
    machineClass: string;
    transitTime: string;
    method: string;
    estRange: string;
  }) => {
    const serviceRequired = `Freight Booking: ${details.destination}`;
    const msg = `[PORT FREIGHT & OCEAN LOGISTICS REQUEST]
Destination Port: ${details.destination}
Equipment Class: ${details.machineClass}
Carrier Method: ${details.method}
Estimated Transit: ${details.transitTime}
Freight Benchmark: ${details.estRange}
Departure: Port of Miami / Medley Yard`;

    if (onPreFillQuote) {
      onPreFillQuote(serviceRequired, msg);
    }
    const el = document.getElementById('request-quote');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="buyer-tools" className="py-24 bg-[#0c121e] text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-black uppercase tracking-widest text-amber-500 block">
            INTERACTIVE BUYER TOOLS &amp; CALCULATORS
          </span>
          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
            FINANCE, SHIP &amp; TRADE HEAVY IRON
          </h2>
          <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto">
            Calculate your monthly machinery payments, estimate ocean freight to over 40 global ports, or get a certified cash buyback value for your current fleet.
          </p>
        </div>

        {/* 3 Main Tab Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-3xl mx-auto">
          <button
            type="button"
            onClick={() => setActiveTab('financing')}
            className={`w-full sm:w-auto px-6 py-3.5 text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2.5 transition-all cursor-pointer ${
              activeTab === 'financing'
                ? 'bg-amber-500 text-black shadow-lg ring-2 ring-amber-400 font-black'
                : 'bg-[#162030] text-neutral-300 hover:text-white hover:bg-[#1e2c42] border border-neutral-700'
            }`}
          >
            <Calculator className="w-4 h-4" />
            <span>1. Financing Calculator</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('shipping')}
            className={`w-full sm:w-auto px-6 py-3.5 text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2.5 transition-all cursor-pointer ${
              activeTab === 'shipping'
                ? 'bg-amber-500 text-black shadow-lg ring-2 ring-amber-400 font-black'
                : 'bg-[#162030] text-neutral-300 hover:text-white hover:bg-[#1e2c42] border border-neutral-700'
            }`}
          >
            <Ship className="w-4 h-4" />
            <span>2. Worldwide Shipping Estimator</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('tradein')}
            className={`w-full sm:w-auto px-6 py-3.5 text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2.5 transition-all cursor-pointer ${
              activeTab === 'tradein'
                ? 'bg-amber-500 text-black shadow-lg ring-2 ring-amber-400 font-black'
                : 'bg-[#162030] text-neutral-300 hover:text-white hover:bg-[#1e2c42] border border-neutral-700'
            }`}
          >
            <RefreshCw className="w-4 h-4" />
            <span>3. Trade-In Valuation</span>
          </button>
        </div>

        {/* Active Tool View */}
        <div className="pt-2">
          {activeTab === 'financing' && (
            <FinancingCalculator onApply={handleFinancingApply} />
          )}
          {activeTab === 'shipping' && (
            <ShippingEstimator onBookFreight={handleShippingBook} />
          )}
          {activeTab === 'tradein' && <TradeInWizard />}
        </div>
      </div>

      {/* Hazard Stripe Bottom Divider */}
      <div className="hazard-stripe absolute bottom-0 left-0 right-0" />
    </section>
  );
};