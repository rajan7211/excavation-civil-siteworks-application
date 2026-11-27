import type { FC } from 'react';
import { useState } from 'react';
import {
  X,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Phone,
  MessageCircle,
  Ship,
  Truck,
  Wrench,
  FileText,
  MapPin,
  Sparkles,
  Printer,
  Video,
} from 'lucide-react';
import type { Equipment } from '../types';
import { usePreferences } from '../context/PreferencesContext';

interface EquipmentDetailModalProps {
  equipment: Equipment | null;
  isOpen: boolean;
  onClose: () => void;
  onRequestQuote: (equipmentName: string) => void;
  phone?: string;
  whatsappNumber?: string;
}

export const EquipmentDetailModal: FC<EquipmentDetailModalProps> = ({
  equipment,
  isOpen,
  onClose,
  onRequestQuote,
  phone = '(645) 246-5248',
  whatsappNumber = '16452465248',
}) => {
  const [activeTab, setActiveTab] = useState<'specs' | 'inspection' | 'shipping'>('specs');
  const [copied, setCopied] = useState(false);
  const { formatSpecValue } = usePreferences();

  if (!isOpen || !equipment) return null;

  const specs = (equipment.specifications as Record<string, string>) || {};
  const year = specs.Year || (equipment.name.match(/\b(19\d\d|20\d\d)\b/) ? equipment.name.match(/\b(19\d\d|20\d\d)\b/)![0] : '2022');
  const hours = specs.Hours || 'Low Operating Hours';

  const cleanWhatsapp = (whatsappNumber || phone).replace(/[^0-9]/g, '');
  const whatsappMsg = encodeURIComponent(
    `Hello MITG Team, I am interested in purchasing the ${equipment.name} (${hours}) listed on your site. Please send me pricing and port shipping options.`
  );
  const whatsappUrl = `https://wa.me/${cleanWhatsapp}?text=${whatsappMsg}`;
  const walkaroundMsg = encodeURIComponent(
    `Hello MITG Team, I would like to schedule a LIVE VIDEO WALKAROUND (engine cold start & hydraulics) for the ${equipment.name} (${hours}) at your Medley, FL yard.`
  );
  const walkaroundUrl = `https://wa.me/${cleanWhatsapp}?text=${walkaroundMsg}`;

  const copyMachineLink = () => {
    navigator.clipboard.writeText(`${window.location.origin}/equipment?item=${equipment.slug}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrintSpecSheet = () => {
    const printWin = window.open('', '_blank', 'width=900,height=750');
    if (!printWin) return;

    const imgUrl = equipment.image?.startsWith('http')
      ? equipment.image
      : `${window.location.origin}${equipment.image || '/images/mitg/cat-336-excavator.jpg'}`;

    const specRows = Object.entries(specs)
      .map(
        ([k, v]) =>
          `<tr><td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;color:#6b7280;font-weight:600;text-transform:uppercase;font-size:11px;">${k
            .replace(/([A-Z])/g, ' $1')
            .trim()}</td><td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;font-weight:800;color:#111827;text-align:right;font-size:12px;">${String(
            v
          )}</td></tr>`
      )
      .join('');

    printWin.document.write(`<!DOCTYPE html>
<html>
<head>
  <title>${equipment.name} - MITG Spec Sheet</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 0; padding: 32px; color: #111827; }
    .header { background: #0c121e; color: #fff; padding: 20px 24px; display: flex; justify-content: space-between; align-items: center; border-bottom: 4px solid #f59e0b; }
    .logo { background: #f59e0b; color: #000; font-weight: 900; padding: 6px 14px; font-size: 20px; letter-spacing: 1px; display: inline-block; }
    .title { margin-top: 20px; font-size: 26px; font-weight: 900; text-transform: uppercase; }
    .meta { color: #6b7280; font-size: 12px; font-weight: 700; margin-top: 4px; text-transform: uppercase; }
    .grid { display: flex; gap: 24px; margin-top: 20px; align-items: flex-start; }
    .photo { width: 52%; border: 1px solid #d1d5db; }
    .photo img { width: 100%; display: block; object-fit: cover; }
    .specs { width: 48%; }
    table { width: 100%; border-collapse: collapse; border: 1px solid #e5e7eb; }
    .badge { background: #ecfdf5; color: #047857; border: 1px solid #a7f3d0; padding: 6px 10px; font-size: 11px; font-weight: 800; display: inline-block; margin-top: 16px; text-transform: uppercase; }
    .footer { margin-top: 28px; padding-top: 14px; border-top: 2px solid #0c121e; font-size: 11px; color: #4b5563; display: flex; justify-content: space-between; }
    @media print { body { padding: 16px; } }
  </style>
</head>
<body>
  <div class="header">
    <div><span class="logo">MITG</span> <span style="margin-left:10px;font-weight:700;font-size:13px;letter-spacing:1px;">MACHINERY INTER TRADE GROUP INC.</span></div>
    <div style="text-align:right;font-size:11px;"><strong>${phone}</strong><br/>info@machineryintertrade.com</div>
  </div>
  <div class="title">${equipment.name}</div>
  <div class="meta">Year: ${year} &nbsp;|&nbsp; Category: ${equipment.category} &nbsp;|&nbsp; Hours: ${hours} &nbsp;|&nbsp; Location: Medley, FL</div>
  <p style="font-size:13px;color:#374151;line-height:1.5;margin-top:12px;">${equipment.description}</p>
  <div class="grid">
    <div class="photo"><img src="${imgUrl}" alt="${equipment.name}" /></div>
    <div class="specs">
      <table>${specRows}</table>
      <div class="badge">&#10003; 50-Point Pre-Delivery Inspection Certified</div>
    </div>
  </div>
  <div class="footer">
    <span><strong>Yard Address:</strong> 8145 NW 93rd St, Medley, FL 33166 (Minutes from Port of Miami)</span>
    <span>Export &amp; Financing Available Worldwide</span>
  </div>
  <script>window.onload = function() { setTimeout(function() { window.print(); }, 300); };</script>
</body>
</html>`);
    printWin.document.close();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-fadeIn">
      {/* Modal Dialog Card */}
      <div
        className="relative bg-white text-neutral-900 w-full max-w-4xl max-h-[92vh] overflow-y-auto shadow-2xl border border-neutral-300 rounded-none flex flex-col my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header Bar */}
        <div className="bg-[#0c121e] text-white p-4 sm:p-6 flex items-start justify-between border-b-2 border-amber-500 relative">
          <div className="space-y-1.5 pr-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="bg-amber-500 text-black text-[11px] font-black px-2.5 py-0.5 tracking-wider">
                {year}
              </span>
              <span className="bg-[#162030] text-amber-400 border border-neutral-700 text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5">
                {equipment.category}
              </span>
              <span className="inline-flex items-center gap-1.5 text-emerald-400 text-[11px] font-bold uppercase tracking-wider bg-emerald-950/80 border border-emerald-800 px-2.5 py-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Verified In Yard • Ready to Ship
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-black uppercase tracking-tight text-white">
              {equipment.name}
            </h2>
            <div className="flex items-center gap-4 text-xs text-neutral-400">
              <span className="flex items-center gap-1 font-semibold text-neutral-300">
                <Clock className="w-3.5 h-3.5 text-amber-500" />
                {hours}
              </span>
              <span className="flex items-center gap-1 font-semibold text-neutral-300">
                <MapPin className="w-3.5 h-3.5 text-amber-500" />
                Medley Yard, Florida
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="text-neutral-400 hover:text-white p-2 hover:bg-neutral-800 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 space-y-6">
          {/* Main Visual & Key Highlights Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Machine Main Image */}
            <div className="lg:col-span-7 space-y-3">
              <div className="relative aspect-[4/3] bg-neutral-900 border border-neutral-200 overflow-hidden shadow-sm group">
                <img
                  src={equipment.image || '/images/mitg/cat-336-excavator.jpg'}
                  alt={equipment.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-3 left-3 bg-black/80 backdrop-blur-sm px-3 py-1 text-white text-[11px] font-semibold border border-neutral-700 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-amber-400" />
                  <span>50-Point Pre-Delivery Certified</span>
                </div>
              </div>
              <p className="text-xs text-neutral-600 leading-relaxed italic">
                {equipment.description}
              </p>
            </div>

            {/* Quick Action & Value Deck */}
            <div className="lg:col-span-5 space-y-4 bg-neutral-50 p-4 border border-neutral-200">
              <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-500 block">
                Direct Buyer Desk
              </span>

              {/* Action Buttons */}
              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onRequestQuote(equipment.name);
                  }}
                  className="w-full bg-amber-500 hover:bg-amber-400 text-black text-xs font-black uppercase tracking-wider py-3 px-4 transition-all shadow-md active:translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  <span>REQUEST OFFICIAL QUOTE</span>
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-black uppercase tracking-wider py-3 px-4 transition-all shadow-md flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span>CHAT ON WHATSAPP NOW</span>
                </a>

                <a
                  href={`tel:${phone.replace(/[^0-9]/g, '')}`}
                  className="w-full bg-[#162030] hover:bg-[#242b35] text-white text-xs font-bold uppercase tracking-wider py-2.5 px-4 transition-all border border-neutral-700 flex items-center justify-center gap-2"
                >
                  <Phone className="w-3.5 h-3.5 text-amber-400" />
                  <span>CALL SALES: {phone}</span>
                </a>

                <div className="grid grid-cols-2 gap-2 pt-0.5">
                  <a
                    href={walkaroundUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white hover:bg-amber-50 text-neutral-900 border border-neutral-300 hover:border-amber-500 text-[10px] font-black uppercase tracking-wider py-2 px-2 transition-colors flex items-center justify-center gap-1.5"
                    title="Request live WhatsApp/FaceTime walkaround"
                  >
                    <Video className="w-3.5 h-3.5 text-amber-500" />
                    <span>Video Walkaround</span>
                  </a>
                  <button
                    type="button"
                    onClick={handlePrintSpecSheet}
                    className="bg-white hover:bg-neutral-100 text-neutral-900 border border-neutral-300 hover:border-neutral-500 text-[10px] font-black uppercase tracking-wider py-2 px-2 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                    title="Print or save PDF specification sheet"
                  >
                    <Printer className="w-3.5 h-3.5 text-neutral-700" />
                    <span>PDF Spec Sheet</span>
                  </button>
                </div>
              </div>

              {/* Key Trust Highlights */}
              <div className="border-t border-neutral-200 pt-3 space-y-2 text-xs">
                <div className="flex items-center gap-2 text-neutral-700">
                  <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>Clean title &amp; verified serial number</span>
                </div>
                <div className="flex items-center gap-2 text-neutral-700">
                  <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>Pre-delivery oil &amp; hydraulic cycle test</span>
                </div>
                <div className="flex items-center gap-2 text-neutral-700">
                  <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>Port of Miami export delivery available</span>
                </div>
              </div>

              <div className="pt-1 flex items-center justify-between text-[11px] text-neutral-500">
                <span>Direct Medley Yard inventory</span>
                <button
                  type="button"
                  onClick={copyMachineLink}
                  className="text-amber-600 hover:text-amber-700 font-bold underline cursor-pointer"
                >
                  {copied ? 'Link Copied!' : 'Copy Share Link'}
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Information Tabs */}
          <div>
            {/* Tab Buttons */}
            <div className="flex border-b border-neutral-200 gap-2">
              <button
                type="button"
                onClick={() => setActiveTab('specs')}
                className={`py-2.5 px-4 text-xs font-black uppercase tracking-wider transition-colors border-b-2 cursor-pointer ${
                  activeTab === 'specs'
                    ? 'border-amber-500 text-neutral-900 bg-amber-50/50'
                    : 'border-transparent text-neutral-500 hover:text-neutral-900'
                }`}
              >
                Full Specifications
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('inspection')}
                className={`py-2.5 px-4 text-xs font-black uppercase tracking-wider transition-colors border-b-2 flex items-center gap-1.5 cursor-pointer ${
                  activeTab === 'inspection'
                    ? 'border-amber-500 text-neutral-900 bg-amber-50/50'
                    : 'border-transparent text-neutral-500 hover:text-neutral-900'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5 text-amber-500" />
                <span>50-Point Inspection</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('shipping')}
                className={`py-2.5 px-4 text-xs font-black uppercase tracking-wider transition-colors border-b-2 flex items-center gap-1.5 cursor-pointer ${
                  activeTab === 'shipping'
                    ? 'border-amber-500 text-neutral-900 bg-amber-50/50'
                    : 'border-transparent text-neutral-500 hover:text-neutral-900'
                }`}
              >
                <Ship className="w-3.5 h-3.5 text-amber-500" />
                <span>Shipping &amp; Logistics</span>
              </button>
            </div>

            {/* Tab 1: Full Specifications */}
            {activeTab === 'specs' && (
              <div className="py-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {Object.entries(specs).map(([key, value]) => (
                    <div
                      key={key}
                      className="flex items-center justify-between p-2.5 bg-neutral-50 border border-neutral-200"
                    >
                      <span className="text-neutral-500 font-semibold uppercase tracking-wider text-[11px]">
                        {key.replace(/([A-Z])/g, ' $1').trim()}:
                      </span>
                      <span className="font-black text-neutral-900">{formatSpecValue(String(value))}</span>
                    </div>
                  ))}
                  <div className="flex items-center justify-between p-2.5 bg-neutral-50 border border-neutral-200">
                    <span className="text-neutral-500 font-semibold uppercase tracking-wider text-[11px]">
                      Equipment Location:
                    </span>
                    <span className="font-black text-neutral-900">8145 NW 93rd St, Medley, FL</span>
                  </div>
                  <div className="flex items-center justify-between p-2.5 bg-neutral-50 border border-neutral-200">
                    <span className="text-neutral-500 font-semibold uppercase tracking-wider text-[11px]">
                      Inspection Status:
                    </span>
                    <span className="font-black text-emerald-600">Passed • Work Ready</span>
                  </div>
                </div>
              </div>
            )}

            {/* Tab 2: 50-Point Certified Inspection */}
            {activeTab === 'inspection' && (
              <div className="py-4 space-y-4">
                <div className="bg-amber-50 border border-amber-200 p-3.5 text-xs text-neutral-800 flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-neutral-900">MITG Verified Mechanical Certification</h4>
                    <p className="text-neutral-600 mt-0.5">
                      This machine underwent our mandatory 50-point inspection in Medley, Florida before being listed for sale or export.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div className="border border-neutral-200 p-3.5 space-y-2 bg-white">
                    <h5 className="font-black uppercase tracking-wider text-neutral-900 flex items-center gap-1.5">
                      <Wrench className="w-3.5 h-3.5 text-amber-500" />
                      <span>Engine &amp; Powertrain</span>
                    </h5>
                    <ul className="space-y-1.5 text-neutral-600 text-[11px]">
                      <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> Cold start &amp; idle smoke: Clean</li>
                      <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> Oil pressure &amp; blow-by check: Normal</li>
                      <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> Radiator &amp; cooling pack: Inspected &amp; Cleaned</li>
                      <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> Transmission shifts smoothly through all gears</li>
                    </ul>
                  </div>

                  <div className="border border-neutral-200 p-3.5 space-y-2 bg-white">
                    <h5 className="font-black uppercase tracking-wider text-neutral-900 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                      <span>Hydraulics &amp; Undercarriage</span>
                    </h5>
                    <ul className="space-y-1.5 text-neutral-600 text-[11px]">
                      <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> Main pump pressure: Factory specification</li>
                      <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> Boom, arm &amp; bucket cylinders: Leak-free</li>
                      <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> Track shoes &amp; links: ~80% remaining wear life</li>
                      <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> Sprockets &amp; idlers: Solid condition</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* Tab 3: Shipping & Logistics */}
            {activeTab === 'shipping' && (
              <div className="py-4 space-y-4 text-xs">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="border border-neutral-200 p-4 bg-white space-y-2">
                    <h5 className="font-black uppercase tracking-wider text-neutral-900 flex items-center gap-2">
                      <Ship className="w-4 h-4 text-amber-500" />
                      <span>Ocean Freight &amp; Port Export</span>
                    </h5>
                    <p className="text-neutral-600 text-[11px] leading-relaxed">
                      Our facility in Medley is situated 20 minutes from the <strong>Port of Miami</strong> and <strong>Port Everglades</strong>. We handle RoRo (Roll-on/Roll-off), flat racks, and container disassembly with full export documentation.
                    </p>
                  </div>

                  <div className="border border-neutral-200 p-4 bg-white space-y-2">
                    <h5 className="font-black uppercase tracking-wider text-neutral-900 flex items-center gap-2">
                      <Truck className="w-4 h-4 text-amber-500" />
                      <span>Florida &amp; Regional Hauling</span>
                    </h5>
                    <p className="text-neutral-600 text-[11px] leading-relaxed">
                      Lowboy and RGN trailers available for fast delivery throughout Florida (Orlando, Tampa, Jacksonville, Fort Myers) and across the Southeastern United States.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Modal Bottom Bar */}
        <div className="bg-neutral-100 p-4 border-t border-neutral-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <span className="text-neutral-600 text-center sm:text-left">
            Have questions about this machine? Contact our sales desk at <strong>{phone}</strong>
          </span>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              type="button"
              onClick={onClose}
              className="w-1/2 sm:w-auto px-5 py-2.5 border border-neutral-300 bg-white hover:bg-neutral-50 text-neutral-700 font-bold uppercase tracking-wider cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onRequestQuote(equipment.name);
              }}
              className="w-1/2 sm:w-auto px-6 py-2.5 bg-amber-500 hover:bg-amber-400 text-black font-black uppercase tracking-wider cursor-pointer shadow-sm"
            >
              Request Quote
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
