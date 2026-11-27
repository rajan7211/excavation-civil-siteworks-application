import type { FC } from 'react';
import { Link } from 'react-router-dom';
import { Globe, ArrowRight, CheckCircle2, Phone, Truck, Wrench } from 'lucide-react';

export const AboutPage: FC = () => {
  return (
    <div className="bg-white min-h-screen">
      {/* Page Hero Banner */}
      <section className="bg-[#0c121e] text-white py-16 lg:py-20 border-b border-neutral-800 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <span className="text-amber-500 font-black uppercase tracking-widest text-xs block mb-2">
            TRUSTED DEALER SINCE 2013
          </span>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white">
            A DECADE OF MOVING <br />
            <span className="text-amber-500">HEAVY IRON.</span>
          </h1>
          <p className="text-neutral-300 text-sm sm:text-base max-w-2xl mt-4 font-light leading-relaxed">
            Connecting contractors, fleet managers, and international buyers with reliable used and new construction machinery shipped worldwide from our Medley, Florida yard.
          </p>
        </div>
        <div className="hazard-stripe absolute bottom-0 left-0 right-0" />
      </section>

      {/* Main Narrative Section (Matching Screenshot 6) */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="text-amber-500 font-black text-xs uppercase tracking-widest block">
              OUR HERITAGE
            </span>
            <h2 className="text-3xl sm:text-4xl font-black uppercase text-neutral-900 tracking-tight">
              Machinery Inter Trade Group Inc.
            </h2>
            <p className="text-neutral-600 text-sm sm:text-base leading-relaxed">
              Machinery Inter Trade Group Inc. (MITG) has been a trusted name in heavy construction equipment since 2013. From our Miami-area headquarters, we connect contractors, fleet managers, and international buyers with the machines that get the job done.
            </p>
            <p className="text-neutral-600 text-sm sm:text-base leading-relaxed">
              Whether you are expanding your earthmoving fleet locally or exporting heavy machinery overseas, MITG delivers transparent equipment evaluations, hassle-free port documentation, and reliable logistics from yard to job site.
            </p>

            {/* 4 Checkmark Bullets */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3 text-xs sm:text-sm text-neutral-800 font-medium">
                <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0" />
                <span>Family-owned and operated since 2013</span>
              </div>
              <div className="flex items-center gap-3 text-xs sm:text-sm text-neutral-800 font-medium">
                <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0" />
                <span>Strategically located in Medley, FL — minutes from Port of Miami</span>
              </div>
              <div className="flex items-center gap-3 text-xs sm:text-sm text-neutral-800 font-medium">
                <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0" />
                <span>Multilingual team: English, Spanish, Portuguese</span>
              </div>
              <div className="flex items-center gap-3 text-xs sm:text-sm text-neutral-800 font-medium">
                <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0" />
                <span>Hundreds of satisfied clients across the Americas</span>
              </div>
            </div>

            {/* 4 Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-neutral-200 text-center">
              <div>
                <span className="text-3xl font-black text-amber-500">12+</span>
                <p className="text-[10px] text-neutral-500 mt-1 uppercase tracking-wider font-bold">
                  Years In Business
                </p>
              </div>
              <div>
                <span className="text-3xl font-black text-amber-500">1,500+</span>
                <p className="text-[10px] text-neutral-500 mt-1 uppercase tracking-wider font-bold">
                  Machines Sold
                </p>
              </div>
              <div>
                <span className="text-3xl font-black text-amber-500">40+</span>
                <p className="text-[10px] text-neutral-500 mt-1 uppercase tracking-wider font-bold">
                  Countries Served
                </p>
              </div>
              <div>
                <span className="text-3xl font-black text-amber-500">24/7</span>
                <p className="text-[10px] text-neutral-500 mt-1 uppercase tracking-wider font-bold">
                  Support
                </p>
              </div>
            </div>
          </div>

          {/* Right Yellow Card (Matching Screenshot 6) */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="absolute inset-0 border-2 border-amber-500 translate-x-3 translate-y-3 pointer-events-none" />
            <div className="relative bg-amber-500 text-black p-8 sm:p-12 w-full max-w-md shadow-2xl space-y-6">
              <div>
                <span className="text-6xl sm:text-7xl font-black tracking-tighter block leading-none">
                  2013
                </span>
                <span className="text-sm font-black uppercase tracking-widest text-black/80 mt-2 block">
                  FOUNDED
                </span>
              </div>

              <div className="border-t border-black/20 pt-6 space-y-3">
                <blockquote className="text-sm italic font-medium leading-relaxed text-black/90">
                  “Quality machinery, fair pricing, and service that stands behind every sale.”
                </blockquote>
                <p className="text-xs font-black uppercase tracking-wider text-black">
                  — THE MITG TEAM
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full Service Dealer Pillars */}
      <section className="py-20 bg-neutral-50 border-y border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
            <span className="text-amber-500 font-black uppercase tracking-widest text-xs">
              WHAT WE DO
            </span>
            <h2 className="text-3xl sm:text-4xl font-black uppercase text-neutral-900 tracking-tight">
              Full Service Heavy Equipment Dealer
            </h2>
            <p className="text-neutral-500 text-xs sm:text-sm">
              From sourcing to shipping, we handle every step so you can focus on the job site.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 border border-neutral-200 shadow-sm space-y-4">
              <div className="w-12 h-12 bg-amber-500 text-black flex items-center justify-center font-bold">
                <Globe className="w-6 h-6" />
              </div>
              <h3 className="text-base font-black uppercase tracking-wider text-neutral-900">Worldwide Export</h3>
              <p className="text-neutral-600 text-xs sm:text-sm leading-relaxed">
                Full export documentation, container loading, Roll-on/Roll-off (RoRo) port handling, and ocean freight logistics to over 40 countries.
              </p>
            </div>

            <div className="bg-white p-8 border border-neutral-200 shadow-sm space-y-4">
              <div className="w-12 h-12 bg-amber-500 text-black flex items-center justify-center font-bold">
                <Wrench className="w-6 h-6" />
              </div>
              <h3 className="text-base font-black uppercase tracking-wider text-neutral-900">Inspection &amp; Service</h3>
              <p className="text-neutral-600 text-xs sm:text-sm leading-relaxed">
                Every machine undergoes an exhaustive pre-delivery inspection covering hydraulics, powertrain, undercarriage wear, and electrical systems.
              </p>
            </div>

            <div className="bg-white p-8 border border-neutral-200 shadow-sm space-y-4">
              <div className="w-12 h-12 bg-amber-500 text-black flex items-center justify-center font-bold">
                <Truck className="w-6 h-6" />
              </div>
              <h3 className="text-base font-black uppercase tracking-wider text-neutral-900">Domestic Delivery</h3>
              <p className="text-neutral-600 text-xs sm:text-sm leading-relaxed">
                Dedicated lowboy and flatbed transport trailers providing fast, dependable job-site mobilization throughout Florida and the Southeast.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-[#0c121e] text-white py-16 text-center border-t border-neutral-800 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight">
            Ready to Upgrade Your Equipment Fleet?
          </h2>
          <p className="text-neutral-400 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
            Call our direct sales desk in Medley, Florida or request an online quote with guaranteed same-day response.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-4">
            <Link
              to="/quote"
              className="bg-amber-500 hover:bg-amber-400 text-black text-xs font-black uppercase tracking-wider py-3.5 px-8 shadow-md"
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