import type { FC } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import type { SiteSettings } from '../types';

interface FooterProps {
  settings?: SiteSettings;
}

export const Footer: FC<FooterProps> = ({ settings }) => {
  const phone = settings?.phone || '(645) 246-5248';
  const emailAddr = settings?.email || 'info@machineryintertrade.com';
  const address = settings?.address || '8145 NW 93rd St, Medley, FL 33166';

  return (
    <footer className="bg-[#0c121e] text-neutral-300 relative">
      {/* Top Safety Hazard Stripe Divider */}
      <div className="hazard-stripe w-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-neutral-800">
          {/* Column 1: Company Logo & Description */}
          <div className="md:col-span-2 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3 group">
              <div className="bg-amber-500 text-black font-black text-xl px-3 py-1 tracking-wider shadow-sm flex items-center justify-center">
                MITG
              </div>
              <div className="flex flex-col text-xs font-bold tracking-widest uppercase text-white leading-tight">
                <span>MACHINERY INTER TRADE</span>
                <span className="text-[10px] text-neutral-400 font-medium">GROUP INC.</span>
              </div>
            </Link>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-md leading-relaxed">
              Trusted name in heavy construction equipment since 2013. Connecting contractors, fleet managers, and international buyers with quality used and new machinery shipped worldwide from our Medley, Florida yard.
            </p>
            <div className="text-xs text-amber-500 font-semibold flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              Trusted Heavy Iron Dealer • Global Logistics &amp; In-House Inspections
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h4 className="text-xs font-black uppercase tracking-widest text-amber-500">
              QUICK LINKS
            </h4>
            <ul className="space-y-2.5 text-xs font-semibold text-neutral-300">
              <li>
                <Link to="/" className="hover:text-amber-400 transition-colors">HOME</Link>
              </li>
              <li>
                <Link to="/equipment" className="hover:text-amber-400 transition-colors">INVENTORY</Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-amber-400 transition-colors">SERVICES</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-amber-400 transition-colors">ABOUT US</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-amber-400 transition-colors">CONTACT</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Details */}
          <div className="space-y-4">
            <h4 className="text-xs font-black uppercase tracking-widest text-amber-500">
              CONTACT
            </h4>
            <div className="space-y-3 text-xs text-neutral-400">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <span>{address}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-500 shrink-0" />
                <a href={`tel:${phone.replace(/[^0-9]/g, '')}`} className="hover:text-white transition-colors">
                  {phone}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-500 shrink-0" />
                <a href={`mailto:${emailAddr}`} className="hover:text-white transition-colors">
                  {emailAddr}
                </a>
              </p>
              <p className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <span>Mon–Fri: 8:00 AM – 6:00 PM<br />Saturday: by appointment</span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-500 gap-4">
          <p>© 2026 Machinery Inter Trade Group Inc. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/admin/login" className="hover:text-amber-400 transition-colors">
              Staff Portal
            </Link>
            <span>•</span>
            <Link to="/quote" className="hover:text-amber-400 transition-colors">
              Request a Quote
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
