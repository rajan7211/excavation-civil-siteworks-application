import { useEffect, useState } from 'react';
import type { FC, FormEvent } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  CheckCircle2,
  AlertCircle,
  Phone,
  ShieldCheck,
  ChevronRight,
  Globe,
} from 'lucide-react';
import { submitEnquiry } from '../services/api';

export const QuotePage: FC = () => {
  const [searchParams] = useSearchParams();
  const prefillService = searchParams.get('service') || '';
  const prefillMachine = searchParams.get('machine') || '';

  const [formData, setFormData] = useState({
    fullName: '',
    company: '',
    phone: '',
    email: '',
    equipmentOfInterest: prefillMachine || '',
    serviceRequired: prefillService || 'Heavy Machinery Quote',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [refId, setRefId] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (prefillService) {
      setFormData((prev) => ({ ...prev, serviceRequired: prefillService }));
    }
    if (prefillMachine) {
      setFormData((prev) => ({
        ...prev,
        equipmentOfInterest: prefillMachine,
      }));
    }
  }, [prefillService, prefillMachine]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    try {
      const fullMessage = `[Company: ${formData.company || 'N/A'}] [Equipment: ${
        formData.equipmentOfInterest || 'General Inquiry'
      }] ${formData.message}`;

      const res = await submitEnquiry({
        name: formData.fullName,
        phone: formData.phone,
        email: formData.email,
        location: 'Medley, FL',
        serviceRequired: formData.equipmentOfInterest || formData.serviceRequired,
        message: fullMessage,
      });

      setSubmitted(true);
      setRefId(res.enquiryId || 'MITG-' + Math.floor(100000 + Math.random() * 900000));
    } catch (err: any) {
      setErrorMsg(
        err.response?.data?.message ||
          'Failed to submit quotation request. Please give our sales desk a direct call at (645) 246-5248.',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Header Banner */}
      <section className="bg-[#0c121e] text-white py-16 lg:py-20 border-b border-neutral-800 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-amber-500 font-bold mb-3">
            <Link to="/" className="text-neutral-400 hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-neutral-600" />
            <span>Request a Quote</span>
          </div>
          <span className="text-xs font-black uppercase tracking-widest text-amber-500 block mb-2">
            DIRECT DEALER INVENTORY &amp; QUOTE
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-white mb-4">
            REQUEST A FORMAL QUOTE
          </h1>
          <p className="text-neutral-300 text-sm sm:text-base max-w-2xl font-light leading-relaxed">
            Tell us what machinery or service you need. Our heavy equipment specialists provide transparent pricing, shipping schedules, and export estimates within one business day.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4 text-xs font-semibold uppercase tracking-wider text-neutral-300">
            <span className="flex items-center gap-1.5 bg-[#162030] px-3.5 py-2 border border-neutral-700">
              <ShieldCheck className="w-4 h-4 text-amber-500" /> Trusted Dealer Since 2013
            </span>
            <span className="flex items-center gap-1.5 bg-[#162030] px-3.5 py-2 border border-neutral-700">
              <Globe className="w-4 h-4 text-amber-500" /> Shipped Worldwide from Medley, FL
            </span>
            <span className="flex items-center gap-1.5 bg-[#162030] px-3.5 py-2 border border-neutral-700">
              <Phone className="w-4 h-4 text-amber-500" /> Call Direct: (645) 246-5248
            </span>
          </div>
        </div>
        <div className="hazard-stripe absolute bottom-0 left-0 right-0" />
      </section>

      {/* Form Container */}
      <section className="py-20 bg-[#f8f9fa]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {submitted ? (
            <div className="bg-white border border-neutral-200 p-10 text-center shadow-lg space-y-6">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-neutral-900">
                Quote Request Submitted
              </h2>
              <p className="text-neutral-600 text-sm max-w-md mx-auto leading-relaxed">
                Thank you! Your inquiry reference is{' '}
                <span className="font-black text-amber-600">{refId}</span>. Our machinery sales team will review your requirements and respond within one business day.
              </p>
              <div className="pt-4 flex flex-wrap justify-center gap-4">
                <Link
                  to="/equipment"
                  className="bg-amber-500 hover:bg-amber-400 text-black text-xs font-extrabold uppercase tracking-wider px-6 py-3"
                >
                  Browse More Inventory
                </Link>
                <Link
                  to="/"
                  className="bg-[#162030] hover:bg-neutral-800 text-white text-xs font-bold uppercase tracking-wider px-6 py-3"
                >
                  Return to Home
                </Link>
              </div>
            </div>
          ) : (
            <div className="bg-white p-8 sm:p-12 border border-neutral-200 shadow-md">
              <div className="mb-8 border-b border-neutral-200 pb-6">
                <span className="text-[10px] font-black uppercase tracking-widest text-amber-500 block mb-1">
                  OFFICIAL INQUIRY FORM
                </span>
                <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-neutral-900">
                  EQUIPMENT &amp; LOGISTICS QUOTE
                </h2>
                <p className="text-xs sm:text-sm text-neutral-500 mt-1">
                  Fields marked with an asterisk (*) are required.
                </p>
              </div>

              {errorMsg && (
                <div className="p-4 bg-red-50 border border-red-200 text-red-800 text-xs flex items-center gap-2 mb-6">
                  <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="e.g. John Miller"
                      className="w-full border border-neutral-300 px-3.5 py-2.5 text-xs text-neutral-900 rounded-none focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1.5">
                      Company
                    </label>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="e.g. Miller Contracting Inc."
                      className="w-full border border-neutral-300 px-3.5 py-2.5 text-xs text-neutral-900 rounded-none focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="john@construction.com"
                      className="w-full border border-neutral-300 px-3.5 py-2.5 text-xs text-neutral-900 rounded-none focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="(645) 246-5248"
                      className="w-full border border-neutral-300 px-3.5 py-2.5 text-xs text-neutral-900 rounded-none focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1.5">
                    Equipment of Interest
                  </label>
                  <input
                    type="text"
                    value={formData.equipmentOfInterest}
                    onChange={(e) =>
                      setFormData({ ...formData, equipmentOfInterest: e.target.value })
                    }
                    placeholder="e.g. CAT 336 Excavator, Volvo A40G Hauler, Grove Crane..."
                    className="w-full border border-neutral-300 px-3.5 py-2.5 text-xs text-neutral-900 rounded-none focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1.5">
                    Project &amp; Machinery Needs *
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about your project location, equipment needs, or shipping destination..."
                    className="w-full border border-neutral-300 px-3.5 py-2.5 text-xs text-neutral-900 rounded-none focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-amber-500 hover:bg-amber-400 text-black text-xs font-black uppercase tracking-wider py-4 shadow-md transition-all cursor-pointer"
                  >
                    {loading ? 'SENDING REQUEST...' : 'SEND REQUEST'}
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};