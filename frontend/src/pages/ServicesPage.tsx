import type { FC } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ShieldCheck,
  Phone,
  ChevronRight,
  Search,
  Globe,
  Truck,
  Wrench,
  DollarSign,
  RefreshCw,
} from 'lucide-react';

export const ServicesPage: FC = () => {
  const capabilities = [
    {
      id: 'equipment-sourcing',
      title: 'EQUIPMENT SOURCING',
      subtitle: 'Precision Machine Acquisition',
      description:
        'Tell us what you need. We find the right machine at the right price through our global network of verified dealers, auctions, and enterprise fleet liquidations.',
      details: [
        'Custom machine specification matching',
        'Direct dealer and fleet auction access',
        'Thorough serial number and title verification',
        'Competitive wholesale and retail pricing',
      ],
      icon: Search,
      highlight: false,
    },
    {
      id: 'worldwide-export',
      title: 'WORLDWIDE EXPORT',
      subtitle: 'Ocean Freight & Port Logistics',
      description:
        'Full export documentation, port handling, RoRo (Roll-on/Roll-off), container dismantling, and customs clearance logistics to over 40 countries across Latin America, the Caribbean, Europe, and Africa.',
      details: [
        'Minutes from Port of Miami & Port Everglades',
        'Complete export documentation & bill of lading',
        'Specialized heavy equipment containerization',
        'Marine transit insurance coverage',
      ],
      icon: Globe,
      highlight: false,
    },
    {
      id: 'local-delivery',
      title: 'LOCAL DELIVERY',
      subtitle: 'Florida & Southeast Heavy Hauling',
      description:
        'Lowboy and flatbed transport trailers providing prompt job-site delivery throughout Florida and the Southeastern United States.',
      details: [
        'Company-owned heavy transport lowboys',
        'Wide-load and overweight permitting handled',
        'Direct-to-site job delivery coordination',
        'Emergency rapid mobilization options',
      ],
      icon: Truck,
      highlight: false,
    },
    {
      id: 'inspection-service',
      title: 'INSPECTION & SERVICE',
      subtitle: 'Certified Pre-Delivery Quality',
      description:
        'Pre-delivery 50-point inspections and in-house mechanical servicing by certified heavy machinery technicians before any machine leaves our yard.',
      details: [
        'Hydraulic pressure and cycle testing',
        'Engine diagnostics and fluid oil sampling',
        'Undercarriage and track wear measurement',
        'Full operational safety verification',
      ],
      icon: Wrench,
      highlight: false,
    },
    {
      id: 'financing-options',
      title: 'FINANCING OPTIONS',
      subtitle: 'Flexible Equipment Capital',
      description:
        'We work with leading commercial lenders and capital partners to provide tailored equipment financing, leasing, and seasonal payment structures.',
      details: [
        'Quick credit approval turnaround',
        'Competitive commercial equipment rates',
        'Structured lease-to-own programs',
        'Financing available for domestic & export buyers',
      ],
      icon: DollarSign,
      highlight: true,
    },
    {
      id: 'trade-ins-welcome',
      title: 'TRADE-INS WELCOME',
      subtitle: 'Fleet Modernization & Buyback',
      description:
        'Upgrade your fleet — we buy used construction machinery in any condition and offer aggressive trade-in allowances toward your next purchase.',
      details: [
        'Fair market cash offers within 24 hours',
        'Single machines to entire fleet buyouts',
        'Prompt on-site equipment appraisal',
        'Immediate wire payment and transport pickup',
      ],
      icon: RefreshCw,
      highlight: false,
    },
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Banner (Matching MITG Dark Navy Theme) */}
      <section className="bg-[#0c121e] text-white py-16 lg:py-20 border-b border-neutral-800 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-amber-500 font-bold mb-3">
            <Link to="/" className="text-neutral-400 hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-neutral-600" />
            <span>Dealer Services</span>
          </div>
          <span className="text-xs font-black uppercase tracking-widest text-amber-500 block mb-2">
            WHAT WE DO
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-white mb-4">
            FULL SERVICE DEALER
          </h1>
          <p className="text-neutral-300 text-sm sm:text-base max-w-2xl font-light leading-relaxed">
            From sourcing to shipping, we handle every step so you can focus on the job site.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4 text-xs font-semibold uppercase tracking-wider text-neutral-300">
            <span className="flex items-center gap-1.5 bg-[#162030] px-3.5 py-2 border border-neutral-700">
              <ShieldCheck className="w-4 h-4 text-amber-500" /> 12+ Years Industry Experience
            </span>
            <span className="flex items-center gap-1.5 bg-[#162030] px-3.5 py-2 border border-neutral-700">
              <Globe className="w-4 h-4 text-amber-500" /> 40+ Countries Served
            </span>
            <span className="flex items-center gap-1.5 bg-[#162030] px-3.5 py-2 border border-neutral-700">
              <Phone className="w-4 h-4 text-amber-500" /> Direct Sales Desk: (645) 246-5248
            </span>
          </div>
        </div>

        {/* Hazard Stripe Divider */}
        <div className="hazard-stripe absolute bottom-0 left-0 right-0" />
      </section>

      {/* Services Grid (Matching Screenshot 5) */}
      <section className="py-20 bg-[#f8f9fa]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {capabilities.map((cap) => {
              const IconComp = cap.icon;
              return (
                <div
                  key={cap.id}
                  className={`p-8 border transition-all duration-300 flex flex-col justify-between ${
                    cap.highlight
                      ? 'border-amber-500 shadow-lg bg-amber-50/20'
                      : 'border-neutral-200 hover:border-amber-500 bg-white shadow-sm'
                  }`}
                >
                  <div>
                    {/* Yellow Icon Square */}
                    <div className="w-12 h-12 bg-amber-500 text-black flex items-center justify-center font-bold mb-6">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-amber-600 block mb-1">
                      {cap.subtitle}
                    </span>
                    <h2 className="text-base font-black uppercase tracking-wider text-neutral-900 mb-3">
                      {cap.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed mb-6">
                      {cap.description}
                    </p>

                    {/* Bullet Points */}
                    <ul className="space-y-2 border-t border-neutral-100 pt-4 mb-6">
                      {cap.details.map((detail, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-neutral-700">
                          <span className="text-amber-500 font-bold mt-0.5">•</span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    to={`/?quoteService=${encodeURIComponent(cap.title)}#request-quote`}
                    className="inline-flex items-center text-xs font-black uppercase tracking-wider text-neutral-900 hover:text-amber-600 transition-colors pt-2 border-t border-neutral-100"
                  >
                    Inquire About This Service
                    <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Trade-In & Sourcing Consultation */}
      <section className="bg-[#0c121e] text-white py-16 border-t border-neutral-800 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-500">
            RAPID CONSULTATION &amp; QUOTE
          </span>
          <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tight">
            Need Expert Help Sourcing or Exporting Machinery?
          </h2>
          <p className="text-neutral-300 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
            Our experienced machinery team in Medley, Florida is available Monday through Friday 8:00 AM – 6:00 PM.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-4">
            <Link
              to="/quote"
              className="bg-amber-500 hover:bg-amber-400 text-black text-xs uppercase tracking-wider font-extrabold py-3.5 px-8 shadow-md"
            >
              REQUEST A QUOTE
              <ArrowRight className="w-4 h-4 ml-1.5 inline-block" />
            </Link>
            <a
              href="tel:6452465248"
              className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-neutral-200 hover:text-white px-6 py-3.5 border border-neutral-700 hover:border-amber-500 transition-colors bg-[#162030]"
            >
              <Phone className="w-4 h-4 text-amber-500 mr-2" />
              Call (645) 246-5248
            </a>
          </div>
        </div>
        <div className="hazard-stripe absolute bottom-0 left-0 right-0" />
      </section>
    </div>
  );
};