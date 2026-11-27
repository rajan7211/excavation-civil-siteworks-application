import { useState } from 'react';
import type { FC, FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  CheckCircle2,
  AlertCircle,
  ChevronRight,
  ShieldCheck,
} from 'lucide-react';
import { submitEnquiry } from '../services/api';

export const ContactPage: FC = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    company: '',
    email: '',
    phone: '',
    equipmentOfInterest: '',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      const fullMessage = `[Company: ${formData.company || 'N/A'}] [Equipment: ${
        formData.equipmentOfInterest || 'General Inquiry'
      }] ${formData.message}`;

      const res = await submitEnquiry({
        name: formData.fullName,
        phone: formData.phone,
        email: formData.email,
        location: 'Medley, FL',
        serviceRequired: formData.equipmentOfInterest || 'Heavy Equipment Quote',
        message: fullMessage,
      });

      setSuccessMsg(
        res.message ||
          'Thank you! Your quote request has been received. Our team will respond within one business day.',
      );
      setFormData({
        fullName: '',
        company: '',
        email: '',
        phone: '',
        equipmentOfInterest: '',
        message: '',
      });
    } catch (err: any) {
      setErrorMsg(
        err.response?.data?.message ||
          'Failed to send request. Please contact us directly at (645) 246-5248.',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Header */}
      <section className="bg-[#0c121e] text-white py-16 lg:py-20 border-b border-neutral-800 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-amber-500 font-bold mb-3">
            <Link to="/" className="text-neutral-400 hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-neutral-600" />
            <span>Contact &amp; Quotes</span>
          </div>
          <span className="text-xs font-black uppercase tracking-widest text-amber-500 block mb-2">
            GET IN TOUCH
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-white mb-4">
            REQUEST A QUOTE
          </h1>
          <p className="text-neutral-300 text-sm sm:text-base max-w-2xl font-light leading-relaxed">
            Tell us what you're looking for. Our team responds to every inquiry within one business day.
          </p>
        </div>
        <div className="hazard-stripe absolute bottom-0 left-0 right-0" />
      </section>

      {/* Main Contact Grid (Matching Screenshot 3) */}
      <section className="py-20 bg-[#f8f9fa]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Contact Information */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <span className="bg-amber-500 text-black text-[10px] font-black uppercase tracking-widest px-2.5 py-1 inline-block mb-3">
                  GET IN TOUCH
                </span>
                <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-neutral-900">
                  REQUEST A QUOTE
                </h2>
                <p className="text-xs sm:text-sm text-neutral-500 mt-2 leading-relaxed">
                  Tell us what you're looking for. Our team responds to every inquiry within one business day.
                </p>
              </div>

              {/* 4 Icon Detail Boxes (Matching Screenshot 3) */}
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#162030] text-amber-400 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-400 block">
                      PHONE
                    </span>
                    <a
                      href="tel:6452465248"
                      className="text-xs sm:text-sm font-black text-neutral-900 hover:text-amber-600 transition-colors"
                    >
                      (645) 246-5248
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#162030] text-amber-400 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-400 block">
                      EMAIL
                    </span>
                    <a
                      href="mailto:info@machineryintertrade.com"
                      className="text-xs sm:text-sm font-black text-neutral-900 hover:text-amber-600 transition-colors"
                    >
                      info@machineryintertrade.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#162030] text-amber-400 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-400 block">
                      ADDRESS
                    </span>
                    <p className="text-xs sm:text-sm font-black text-neutral-900">
                      8145 NW 93rd St, Medley, FL 33166
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#162030] text-amber-400 flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-400 block">
                      HOURS
                    </span>
                    <p className="text-xs sm:text-sm font-black text-neutral-900">
                      Mon – Fri: 8:00 AM – 6:00 PM <br />
                      <span className="text-neutral-500 font-normal text-xs">Saturday: by appointment</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Trust Badge */}
              <div className="p-4 bg-white border border-neutral-200 flex items-center gap-3">
                <ShieldCheck className="w-6 h-6 text-amber-500 shrink-0" />
                <div className="text-xs">
                  <span className="font-bold text-neutral-900 block">Trusted Heavy Equipment Dealer</span>
                  <span className="text-neutral-500">12+ years serving contractors and fleet owners worldwide.</span>
                </div>
              </div>
            </div>

            {/* Right Quote Request Form Card (Matching Screenshot 3) */}
            <div className="lg:col-span-7 bg-white p-8 sm:p-10 border border-neutral-200 shadow-md">
              {successMsg && (
                <div className="p-4 bg-green-50 border border-green-200 text-green-800 text-xs flex items-center gap-2 mb-6">
                  <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
                  <span>{successMsg}</span>
                </div>
              )}

              {errorMsg && (
                <div className="p-4 bg-red-50 border border-red-200 text-red-800 text-xs flex items-center gap-2 mb-6">
                  <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-700 mb-1">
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
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-700 mb-1">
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

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-700 mb-1">
                      Email *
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
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-700 mb-1">
                      Phone *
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
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-700 mb-1">
                    Equipment of Interest
                  </label>
                  <input
                    type="text"
                    value={formData.equipmentOfInterest}
                    onChange={(e) =>
                      setFormData({ ...formData, equipmentOfInterest: e.target.value })
                    }
                    placeholder="e.g. CAT 336 Excavator"
                    className="w-full border border-neutral-300 px-3.5 py-2.5 text-xs text-neutral-900 rounded-none focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-700 mb-1">
                    Message *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about your project and equipment needs..."
                    className="w-full border border-neutral-300 px-3.5 py-2.5 text-xs text-neutral-900 rounded-none focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-amber-500 hover:bg-amber-400 text-black text-xs font-black uppercase tracking-wider py-3.5 shadow-md transition-all cursor-pointer"
                  >
                    {loading ? 'SENDING REQUEST...' : 'SEND REQUEST'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};