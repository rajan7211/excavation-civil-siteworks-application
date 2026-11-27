import { useState } from 'react';
import type { FC, FormEvent } from 'react';
import {
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
} from 'lucide-react';
import { submitEnquiry } from '../../services/api';

export const TradeInWizard: FC = () => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(false);
  const [success, setSuccess] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');

  // Form State
  const [tradeData, setTradeData] = useState({
    // Step 1
    make: 'Caterpillar',
    year: '2019',
    model: '',
    category: 'Excavator',
    hours: '',
    // Step 2
    operationalStatus: 'Runs & Operates - Job Ready',
    undercarriage: '50% - 80% Wear Remaining',
    location: '',
    transactionType: 'Trade Toward Machine Purchase',
    targetMachine: 'CAT 336 Hydraulic Excavator',
    // Step 3
    fullName: '',
    company: '',
    email: '',
    phone: '',
    askingPrice: '',
    notes: '',
  });

  const makes = ['Caterpillar', 'Komatsu', 'Volvo', 'Bobcat', 'John Deere', 'Hitachi', 'Case', 'Other'];
  const categories = ['Excavator', 'Bulldozer', 'Wheel Loader', 'Dump Truck', 'Mobile Crane', 'Skid Steer'];

  const handleNext = () => {
    setErrorMsg('');
    if (currentStep === 1) {
      if (!tradeData.model.trim()) {
        setErrorMsg('Please specify your machine model (e.g. CAT 320D).');
        return;
      }
      if (!tradeData.hours.trim()) {
        setErrorMsg('Please enter estimated operating hours.');
        return;
      }
    }
    if (currentStep === 2) {
      if (!tradeData.location.trim()) {
        setErrorMsg('Please enter the current equipment location (City, State / Country).');
        return;
      }
    }
    setCurrentStep((prev) => Math.min(3, prev + 1));
  };

  const handleBack = () => {
    setErrorMsg('');
    setCurrentStep((prev) => Math.max(1, prev - 1));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    try {
      const formattedMessage = `[TRADE-IN VALUATION REQUEST]
Machine: ${tradeData.year} ${tradeData.make} ${tradeData.model} (${tradeData.category})
Hours: ${tradeData.hours} hrs
Mechanical Status: ${tradeData.operationalStatus}
Undercarriage/Tires: ${tradeData.undercarriage}
Current Location: ${tradeData.location}
Intent: ${tradeData.transactionType} ${tradeData.targetMachine ? `(Target: ${tradeData.targetMachine})` : ''}
Asking Value: $${tradeData.askingPrice || 'Open to MITG Offer'} USD
Company: ${tradeData.company || 'N/A'}
Additional Notes: ${tradeData.notes || 'None'}`;

      await submitEnquiry({
        name: tradeData.fullName,
        phone: tradeData.phone,
        email: tradeData.email,
        location: tradeData.location,
        serviceRequired: `Trade-In: ${tradeData.year} ${tradeData.make} ${tradeData.model}`,
        message: formattedMessage,
      });

      setSuccess(true);
    } catch (err: any) {
      setErrorMsg(
        err.response?.data?.message ||
          'Failed to submit trade-in request. Please call our appraisal desk directly at (645) 246-5248.',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white border border-neutral-200 shadow-lg">
      {/* Header Bar */}
      <div className="bg-[#0c121e] text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-2 border-amber-500">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-amber-500 text-black flex items-center justify-center font-black">
            <RefreshCw className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] font-black uppercase tracking-widest text-amber-500 block">
              FLEET BUYBACK &amp; TRADE ALLOWANCE
            </span>
            <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white">
              TRADE-IN VALUATION WIZARD
            </h3>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs text-neutral-300 bg-[#162030] px-3.5 py-1.5 border border-neutral-700">
          <ShieldCheck className="w-4 h-4 text-amber-500" />
          <span>Guaranteed Cash Offers Within 24 Hours</span>
        </div>
      </div>

      {/* 3-Step Progress Indicator */}
      <div className="bg-neutral-100 border-b border-neutral-200 px-6 sm:px-10 py-4">
        <div className="flex items-center justify-between max-w-xl mx-auto text-xs font-bold uppercase tracking-wider">
          <div className={`flex items-center gap-2 ${currentStep >= 1 ? 'text-amber-600 font-black' : 'text-neutral-400'}`}>
            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${currentStep >= 1 ? 'bg-amber-500 text-black' : 'bg-neutral-300 text-neutral-600'}`}>
              1
            </span>
            <span className="hidden sm:inline">Machine Profile</span>
          </div>
          <div className="w-12 sm:w-20 h-0.5 bg-neutral-300" />
          <div className={`flex items-center gap-2 ${currentStep >= 2 ? 'text-amber-600 font-black' : 'text-neutral-400'}`}>
            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${currentStep >= 2 ? 'bg-amber-500 text-black' : 'bg-neutral-300 text-neutral-600'}`}>
              2
            </span>
            <span className="hidden sm:inline">Condition &amp; Location</span>
          </div>
          <div className="w-12 sm:w-20 h-0.5 bg-neutral-300" />
          <div className={`flex items-center gap-2 ${currentStep >= 3 ? 'text-amber-600 font-black' : 'text-neutral-400'}`}>
            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${currentStep >= 3 ? 'bg-amber-500 text-black' : 'bg-neutral-300 text-neutral-600'}`}>
              3
            </span>
            <span className="hidden sm:inline">Appraisal &amp; Offer</span>
          </div>
        </div>
      </div>

      <div className="p-6 sm:p-10">
        {success ? (
          <div className="text-center py-10 max-w-lg mx-auto space-y-4">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="text-2xl font-black uppercase tracking-tight text-neutral-900">
              Valuation Request Received!
            </h4>
            <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
              Our appraisal team has logged your <strong>{tradeData.year} {tradeData.make} {tradeData.model}</strong>. We will evaluate current auction benchmarks and email/call you with a competitive cash buyback or trade-in offer within 24 hours.
            </p>
            <button
              type="button"
              onClick={() => {
                setSuccess(false);
                setCurrentStep(1);
                setTradeData({
                  make: 'Caterpillar',
                  year: '2019',
                  model: '',
                  category: 'Excavator',
                  hours: '',
                  operationalStatus: 'Runs & Operates - Job Ready',
                  undercarriage: '50% - 80% Wear Remaining',
                  location: '',
                  transactionType: 'Trade Toward Machine Purchase',
                  targetMachine: 'CAT 336 Hydraulic Excavator',
                  fullName: '',
                  company: '',
                  email: '',
                  phone: '',
                  askingPrice: '',
                  notes: '',
                });
              }}
              className="mt-4 px-6 py-2.5 bg-neutral-900 text-white text-xs font-bold uppercase tracking-wider hover:bg-amber-500 hover:text-black transition-colors cursor-pointer"
            >
              Submit Another Trade-In
            </button>
          </div>
        ) : (
          <div className="max-w-2xl mx-auto">
            {errorMsg && (
              <div className="p-3.5 bg-red-50 border border-red-200 text-red-800 text-xs flex items-center gap-2 mb-6">
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* STEP 1: MACHINE DETAILS */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-amber-600 block mb-1">
                    STEP 1 OF 3
                  </span>
                  <h4 className="text-lg font-black uppercase tracking-tight text-neutral-900">
                    TELL US ABOUT THE MACHINE YOU WANT TO SELL OR TRADE
                  </h4>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1">
                      Manufacturer / Make *
                    </label>
                    <select
                      value={tradeData.make}
                      onChange={(e) => setTradeData({ ...tradeData, make: e.target.value })}
                      className="w-full border border-neutral-300 px-3.5 py-2.5 text-xs text-neutral-900 rounded-none focus:outline-none focus:border-amber-500 font-bold bg-white"
                    >
                      {makes.map((m) => (
                        <option key={m} value={m}>
                          {m}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1">
                      Manufacturing Year *
                    </label>
                    <input
                      type="number"
                      min={2000}
                      max={2026}
                      value={tradeData.year}
                      onChange={(e) => setTradeData({ ...tradeData, year: e.target.value })}
                      className="w-full border border-neutral-300 px-3.5 py-2.5 text-xs text-neutral-900 rounded-none focus:outline-none focus:border-amber-500 font-bold"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1">
                      Model Number / Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. 336D2L, D65EX-16, 966H"
                      value={tradeData.model}
                      onChange={(e) => setTradeData({ ...tradeData, model: e.target.value })}
                      className="w-full border border-neutral-300 px-3.5 py-2.5 text-xs text-neutral-900 rounded-none focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1">
                      Operating Meter Hours *
                    </label>
                    <input
                      type="number"
                      required
                      placeholder="e.g. 4500"
                      value={tradeData.hours}
                      onChange={(e) => setTradeData({ ...tradeData, hours: e.target.value })}
                      className="w-full border border-neutral-300 px-3.5 py-2.5 text-xs text-neutral-900 rounded-none focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1">
                    Equipment Classification
                  </label>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                    {categories.map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setTradeData({ ...tradeData, category: c })}
                        className={`py-2 text-[11px] font-bold uppercase tracking-wider text-center transition-all cursor-pointer ${
                          tradeData.category === c
                            ? 'bg-amber-500 text-black shadow-sm font-black'
                            : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200 border border-neutral-300'
                        }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-4 flex justify-end">
                  <button
                    type="button"
                    onClick={handleNext}
                    className="bg-amber-500 hover:bg-amber-400 text-black text-xs font-black uppercase tracking-wider px-6 py-3 shadow-md flex items-center gap-2 cursor-pointer"
                  >
                    <span>NEXT: CONDITION &amp; LOCATION</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: CONDITION & LOCATION */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-amber-600 block mb-1">
                    STEP 2 OF 3
                  </span>
                  <h4 className="text-lg font-black uppercase tracking-tight text-neutral-900">
                    MECHANICAL CONDITION &amp; PHYSICAL LOCATION
                  </h4>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-2">
                    Engine, Transmission &amp; Hydraulics:
                  </label>
                  <div className="space-y-2">
                    {[
                      'Runs & Operates - 100% Job Ready',
                      'Runs & Operates - Minor Service/Leaks',
                      'Needs Major Repairs / Engine Overhaul',
                      'Inoperable / Parts Machine',
                    ].map((opt) => (
                      <label
                        key={opt}
                        className={`flex items-center gap-3 p-3 border cursor-pointer transition-all ${
                          tradeData.operationalStatus === opt
                            ? 'border-amber-500 bg-amber-50/40 font-bold'
                            : 'border-neutral-200 hover:bg-neutral-50'
                        }`}
                      >
                        <input
                          type="radio"
                          name="operationalStatus"
                          checked={tradeData.operationalStatus === opt}
                          onChange={() => setTradeData({ ...tradeData, operationalStatus: opt })}
                          className="accent-amber-500"
                        />
                        <span className="text-xs text-neutral-800">{opt}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1">
                      Undercarriage / Tracks / Tires
                    </label>
                    <select
                      value={tradeData.undercarriage}
                      onChange={(e) => setTradeData({ ...tradeData, undercarriage: e.target.value })}
                      className="w-full border border-neutral-300 px-3.5 py-2.5 text-xs text-neutral-900 rounded-none focus:outline-none focus:border-amber-500 bg-white"
                    >
                      <option>80% - 100% (Near New / Excellent)</option>
                      <option>50% - 80% Wear Remaining (Standard)</option>
                      <option>Under 50% (Replacement Needed Soon)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1">
                      Current Machine Location *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Miami, FL / Texas / Colombia"
                      value={tradeData.location}
                      onChange={(e) => setTradeData({ ...tradeData, location: e.target.value })}
                      className="w-full border border-neutral-300 px-3.5 py-2.5 text-xs text-neutral-900 rounded-none focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1">
                    Your Goal / Transaction Type
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        setTradeData({ ...tradeData, transactionType: 'Trade Toward Machine Purchase' })
                      }
                      className={`p-3 text-left border text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                        tradeData.transactionType === 'Trade Toward Machine Purchase'
                          ? 'border-amber-500 bg-amber-500 text-black font-black'
                          : 'border-neutral-300 bg-neutral-50 text-neutral-700'
                      }`}
                    >
                      Trade Toward Upgrade Purchase
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setTradeData({ ...tradeData, transactionType: 'Direct Outright Cash Sale' })
                      }
                      className={`p-3 text-left border text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                        tradeData.transactionType === 'Direct Outright Cash Sale'
                          ? 'border-amber-500 bg-amber-500 text-black font-black'
                          : 'border-neutral-300 bg-neutral-50 text-neutral-700'
                      }`}
                    >
                      Direct Outright Cash Sale
                    </button>
                  </div>
                </div>

                <div className="pt-4 flex justify-between">
                  <button
                    type="button"
                    onClick={handleBack}
                    className="border border-neutral-300 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-neutral-700 hover:bg-neutral-100 flex items-center gap-1.5 cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>BACK</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="bg-amber-500 hover:bg-amber-400 text-black text-xs font-black uppercase tracking-wider px-6 py-3 shadow-md flex items-center gap-2 cursor-pointer"
                  >
                    <span>NEXT: CONTACT &amp; VALUATION</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: CONTACT & SUBMISSION */}
            {currentStep === 3 && (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-amber-600 block mb-1">
                    STEP 3 OF 3
                  </span>
                  <h4 className="text-lg font-black uppercase tracking-tight text-neutral-900">
                    WHERE SHOULD WE SEND YOUR WRITTEN APPRAISAL?
                  </h4>
                </div>

                {/* Summary Pill */}
                <div className="bg-[#0c121e] text-white p-4 flex items-center justify-between text-xs">
                  <div>
                    <span className="text-amber-500 font-bold block uppercase tracking-wider">
                      Appraising Machine:
                    </span>
                    <span className="font-black text-white text-sm">
                      {tradeData.year} {tradeData.make} {tradeData.model} ({tradeData.hours} hrs)
                    </span>
                  </div>
                  <span className="text-[10px] bg-[#162030] text-neutral-300 px-2.5 py-1 border border-neutral-700">
                    {tradeData.transactionType}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Michael Harris"
                      value={tradeData.fullName}
                      onChange={(e) => setTradeData({ ...tradeData, fullName: e.target.value })}
                      className="w-full border border-neutral-300 px-3.5 py-2.5 text-xs text-neutral-900 rounded-none focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1">
                      Company Name
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Harris Earthmoving LLC"
                      value={tradeData.company}
                      onChange={(e) => setTradeData({ ...tradeData, company: e.target.value })}
                      className="w-full border border-neutral-300 px-3.5 py-2.5 text-xs text-neutral-900 rounded-none focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="michael@harrisearth.com"
                      value={tradeData.email}
                      onChange={(e) => setTradeData({ ...tradeData, email: e.target.value })}
                      className="w-full border border-neutral-300 px-3.5 py-2.5 text-xs text-neutral-900 rounded-none focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1">
                      Direct Phone *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="(305) 555-0144"
                      value={tradeData.phone}
                      onChange={(e) => setTradeData({ ...tradeData, phone: e.target.value })}
                      className="w-full border border-neutral-300 px-3.5 py-2.5 text-xs text-neutral-900 rounded-none focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1">
                    Target Asking Price or Estimated Value ($ USD)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. $85,000 (leave blank for MITG fair market appraisal)"
                    value={tradeData.askingPrice}
                    onChange={(e) => setTradeData({ ...tradeData, askingPrice: e.target.value })}
                    className="w-full border border-neutral-300 px-3.5 py-2.5 text-xs text-neutral-900 rounded-none focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1">
                    Serial Number / Attachments / Comments
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Included buckets, hydraulic thumb, recent maintenance history..."
                    value={tradeData.notes}
                    onChange={(e) => setTradeData({ ...tradeData, notes: e.target.value })}
                    className="w-full border border-neutral-300 px-3.5 py-2.5 text-xs text-neutral-900 rounded-none focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="pt-4 flex justify-between items-center">
                  <button
                    type="button"
                    onClick={handleBack}
                    className="border border-neutral-300 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-neutral-700 hover:bg-neutral-100 flex items-center gap-1.5 cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>BACK</span>
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="bg-amber-500 hover:bg-amber-400 text-black text-xs font-black uppercase tracking-wider px-8 py-3.5 shadow-md flex items-center gap-2 cursor-pointer active:translate-y-0.5"
                  >
                    {loading ? 'SUBMITTING APPRAISAL...' : 'GET FORMAL CASH / TRADE OFFER'}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
};