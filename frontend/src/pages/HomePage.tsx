import { useEffect, useState } from 'react';
import type { FC, FormEvent } from 'react';
import { Link, useLocation, useOutletContext, useSearchParams } from 'react-router-dom';
import {
  ShieldCheck,
  CheckCircle2,
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowRight,
  Search,
  Globe,
  Truck,
  Wrench,
  DollarSign,
  AlertCircle,
  Calculator,
  Ship,
  RefreshCw,
  MessageCircle,
  Eye,
  ChevronRight,
} from 'lucide-react';
import { getEquipment, submitEnquiry } from '../services/api';
import type { Equipment, SiteSettings } from '../types';
import { BuyerToolsSection } from '../components/tools/BuyerToolsSection';
import { EquipmentDetailModal } from '../components/EquipmentDetailModal';
import { usePreferences } from '../context/PreferencesContext';

type FeaturedEquipmentItem = Equipment & {
  model: string;
  title: string;
  year: string;
  hours: string;
  estMonthly: string;
};

const EST_MONTHLY_BY_SLUG: Record<string, string> = {
  'cat-336-hydraulic-excavator': '$3,160/mo',
  'komatsu-d65-crawler-dozer': '$2,580/mo',
  'cat-966m-wheel-loader': '$3,540/mo',
  'volvo-a40g-articulated-dump-truck': '$4,680/mo',
  'bobcat-s770-skid-steer-loader': '$920/mo',
  'grove-rt540e-mobile-crane': '$6,120/mo',
};

const FALLBACK_INVENTORY: FeaturedEquipmentItem[] = [
  {
    id: 'cat-336',
    name: 'CAT 336 Hydraulic Excavator',
    slug: 'cat-336-hydraulic-excavator',
    category: 'Excavators',
    description: 'Heavy-duty 36-ton hydraulic excavator equipped with high-reach boom, hydraulic quick coupler, and integrated Grade Assist 2D technology.',
    image: '/images/mitg/cat-336-excavator.jpg',
    specifications: {
      Year: '2021',
      Hours: '3,200 hrs',
      EnginePower: '311 HP',
      BucketCapacity: '2.28 m³',
      MaxDiggingDepth: '8.2 m',
      OperatingWeight: '37,200 kg',
    },
    availability: 'AVAILABLE',
    order: 1,
    year: '2021',
    model: 'CAT 336',
    title: 'HYDRAULIC EXCAVATOR',
    hours: '3,200 hrs',
    estMonthly: '$3,160/mo',
  },
  {
    id: 'komatsu-d65',
    name: 'Komatsu D65 Crawler Dozer',
    slug: 'komatsu-d65-crawler-dozer',
    category: 'Bulldozers',
    description: 'Hydrostatic crawler bulldozer featuring semi-U blade, hydraulic pitch, and heavy multi-shank ripper for tough rocky terrain.',
    image: '/images/mitg/komatsu-d65-dozer.jpg',
    specifications: {
      Year: '2020',
      Hours: '4,100 hrs',
      EnginePower: '217 HP',
      BladeCapacity: '5.6 m³',
      TrackShoeWidth: '610 mm',
      OperatingWeight: '20,500 kg',
    },
    availability: 'AVAILABLE',
    order: 2,
    year: '2020',
    model: 'KOMATSU D65',
    title: 'CRAWLER DOZER',
    hours: '4,100 hrs',
    estMonthly: '$2,580/mo',
  },
  {
    id: 'cat-966m',
    name: 'CAT 966M Wheel Loader',
    slug: 'cat-966m-wheel-loader',
    category: 'Loaders',
    description: 'High-production medium wheel loader with lockup clutch torque converter, heavy counterweight, and quick-attach general purpose bucket.',
    image: '/images/mitg/cat-966m-loader.jpg',
    specifications: {
      Year: '2022',
      Hours: '1,850 hrs',
      EnginePower: '307 HP',
      BreakoutForce: '173 kN',
      BucketCapacity: '4.2 m³',
      OperatingWeight: '23,220 kg',
    },
    availability: 'AVAILABLE',
    order: 3,
    year: '2022',
    model: 'CAT 966M',
    title: 'WHEEL LOADER',
    hours: '1,850 hrs',
    estMonthly: '$3,540/mo',
  },
  {
    id: 'volvo-a40g',
    name: 'Volvo A40G Articulated Dump Truck',
    slug: 'volvo-a40g-articulated-dump-truck',
    category: 'Dump Trucks',
    description: 'High-capacity 40-ton articulated hauler with automatic traction control (ATC), all-terrain bogies, and rapid hydraulic body dump cycles.',
    image: '/images/mitg/volvo-a40g-dump-truck.jpg',
    specifications: {
      Year: '2019',
      Hours: '5,600 hrs',
      Drivetrain: '6x6 Articulated',
      BodyCapacity: '24.0 m³',
      EngineOutput: '476 HP',
      PayloadCapacity: '39,000 kg',
    },
    availability: 'AVAILABLE',
    order: 4,
    year: '2019',
    model: 'VOLVO A40G',
    title: 'ARTICULATED DUMP TRUCK',
    hours: '5,600 hrs',
    estMonthly: '$4,680/mo',
  },
  {
    id: 'bobcat-s770',
    name: 'Bobcat S770 Skid Steer Loader',
    slug: 'bobcat-s770-skid-steer-loader',
    category: 'Loaders',
    description: 'Vertical lift-path skid-steer loader designed for maximum reach at full lift height, high-flow hydraulics, and enclosed climate cab.',
    image: '/images/mitg/bobcat-s770-skid-steer.jpg',
    specifications: {
      Year: '2022',
      Hours: '920 hrs',
      EnginePower: '92 HP',
      TravelSpeed: '19.8 km/h',
      OperatingWeight: '4,162 kg',
      RatedOperatingCapacity: '1,569 kg',
    },
    availability: 'AVAILABLE',
    order: 5,
    year: '2022',
    model: 'BOBCAT S770',
    title: 'SKID STEER LOADER',
    hours: '920 hrs',
    estMonthly: '$920/mo',
  },
  {
    id: 'grove-rt540e',
    name: 'Grove RT540E Rough Terrain Mobile Crane',
    slug: 'grove-rt540e-mobile-crane',
    category: 'Cranes',
    description: '40-ton rough-terrain hydraulic crane equipped with 4-section full power boom, 4-wheel multi-mode steering, and dual axis electric joystick controls.',
    image: '/images/mitg/grove-rt540e-crane.jpg',
    specifications: {
      Year: '2018',
      Hours: '6,400 hrs',
      BoomLength: '31.0 m (102 ft)',
      EnginePower: '160 HP Cummins',
      OutriggerSpan: '6.1 m',
      MaxLiftCapacity: '40 Tonnes',
    },
    availability: 'AVAILABLE',
    order: 6,
    year: '2018',
    model: 'GROVE RT540E',
    title: 'MOBILE CRANE',
    hours: '6,400 hrs',
    estMonthly: '$6,120/mo',
  },
];

function mapEquipmentToFeatured(eq: Equipment): FeaturedEquipmentItem {
  const specs = (eq.specifications as Record<string, string>) || {};
  const parts = eq.name.trim().split(/\s+/);
  const model = parts.slice(0, 2).join(' ').toUpperCase();
  const title = (parts.slice(2).join(' ') || eq.category).toUpperCase();
  return {
    ...eq,
    model,
    title,
    year: specs.Year || eq.name.match(/\b(19\d\d|20\d\d)\b/)?.[0] || '2022',
    hours: specs.Hours || 'Low Hours',
    estMonthly: EST_MONTHLY_BY_SLUG[eq.slug] || '$2,450/mo',
  };
}

export const HomePage: FC = () => {
  const { settings } = useOutletContext<{ settings: SiteSettings }>();
  const { t, formatEstMonthly } = usePreferences();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  // Live yard inventory with fallback to showcase fleet
  const [inventoryItems, setInventoryItems] = useState<FeaturedEquipmentItem[]>(FALLBACK_INVENTORY);

  // Quick View State
  const [selectedQuickView, setSelectedQuickView] = useState<Equipment | null>(null);

  // Quote Request Form State (Matching Screenshot 3)
  const [quoteForm, setQuoteForm] = useState({
    fullName: '',
    company: '',
    email: '',
    phone: '',
    equipmentOfInterest: '',
    message: '',
  });

  const [formLoading, setFormLoading] = useState(false);
  const [formSuccess, setFormSuccess] = useState('');
  const [formError, setFormError] = useState('');

  // Sync featured inventory with live backend database
  useEffect(() => {
    getEquipment()
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setInventoryItems(data.slice(0, 6).map(mapEquipmentToFeatured));
        }
      })
      .catch((err) => console.warn('Using fallback featured inventory:', err));
  }, []);

  // Pre-fill quote form from ?quoteMachine= query param & handle smooth #hash scrolling
  useEffect(() => {
    const quoteMachine = searchParams.get('quoteMachine');
    if (quoteMachine) {
      setQuoteForm((prev) => ({
        ...prev,
        equipmentOfInterest: quoteMachine,
      }));
    }

    if (location.hash) {
      const targetId = location.hash.replace('#', '');
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    }
  }, [location.hash, searchParams]);

  // 6 Service Features from Screenshot 5
  const serviceFeatures = [
    {
      title: 'EQUIPMENT SOURCING',
      description: 'Tell us what you need. We find the right machine at the right price.',
      icon: Search,
      highlight: false,
    },
    {
      title: 'WORLDWIDE EXPORT',
      description: 'Full export documentation, port handling and shipping logistics.',
      icon: Globe,
      highlight: false,
    },
    {
      title: 'LOCAL DELIVERY',
      description: 'Lowboy and flatbed delivery throughout Florida and the Southeast.',
      icon: Truck,
      highlight: false,
    },
    {
      title: 'INSPECTION & SERVICE',
      description: 'Pre-delivery inspections and in-house mechanical service.',
      icon: Wrench,
      highlight: false,
    },
    {
      title: 'FINANCING OPTIONS',
      description: 'We work with leading lenders to help you close the deal.',
      icon: DollarSign,
      highlight: true, // Matching screenshot yellow outline highlight
    },
    {
      title: 'TRADE-INS WELCOME',
      description: 'Upgrade your fleet — we buy used machinery in any condition.',
      icon: ShieldCheck,
      highlight: false,
    },
  ];

  const handleQuoteSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormLoading(true);
    setFormError('');
    setFormSuccess('');

    try {
      const fullMessage = `[Company: ${quoteForm.company || 'N/A'}] [Equipment: ${
        quoteForm.equipmentOfInterest || 'General Inquiry'
      }] ${quoteForm.message}`;

      const res = await submitEnquiry({
        name: quoteForm.fullName,
        phone: quoteForm.phone,
        email: quoteForm.email,
        location: 'Medley, FL',
        serviceRequired: quoteForm.equipmentOfInterest || 'Heavy Machinery Quote',
        message: fullMessage,
      });

      setFormSuccess(
        res.message ||
          'Thank you! Your quote request has been received. Our team will respond within one business day.',
      );
      setQuoteForm({
        fullName: '',
        company: '',
        email: '',
        phone: '',
        equipmentOfInterest: '',
        message: '',
      });
    } catch (err: any) {
      setFormError(
        err.response?.data?.message ||
          'Failed to send request. Please call our direct sales desk at (645) 246-5248.',
      );
    } finally {
      setFormLoading(false);
    }
  };

  const selectEquipmentForQuote = (modelTitle: string) => {
    setQuoteForm((prev) => ({
      ...prev,
      equipmentOfInterest: modelTitle,
    }));
    const el = document.getElementById('request-quote');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handlePreFillQuote = (serviceRequired: string, message: string) => {
    setQuoteForm((prev) => ({
      ...prev,
      equipmentOfInterest: serviceRequired,
      message: message,
    }));
  };

  return (
    <div className="bg-white text-neutral-900 min-h-screen">
      {/* =========================================================================
          1. HERO SECTION (Exact Screenshot 2: Dark CAT Excavator & Yellow Headline)
      ========================================================================= */}
      <section className="relative bg-[#0d131f] text-white overflow-hidden min-h-[580px] lg:min-h-[660px] flex items-center">
        {/* Background Image with Dark Vignette Gradient */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/mitg/hero-bg.jpg"
            alt="MITG Heavy Construction Excavator"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0d131f]/95 via-[#0d131f]/75 to-transparent" />
          <div className="absolute inset-0 bg-black/30" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10 w-full">
          <div className="max-w-2xl space-y-6">
            {/* Trusted Dealer Pill Badge */}
            <div className="inline-flex items-center gap-2 border border-amber-500/80 bg-black/40 text-amber-400 px-3.5 py-1 text-xs font-bold uppercase tracking-wider rounded">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-500" />
              <span>{t.trustedBadge}</span>
            </div>

            {/* Bold Headline (Matching Screenshot 2) */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tight leading-[1.05]">
              {t.heroLine1} <br />
              <span className="text-amber-500 block">{t.heroLine2}</span>
            </h1>

            {/* Subtitle Paragraph */}
            <p className="text-neutral-300 text-sm sm:text-base leading-relaxed font-normal max-w-xl">
              {t.heroSubtitle}
            </p>

            {/* Dual CTAs (Matching Screenshot 2) */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Link
                to="/equipment"
                className="bg-amber-500 hover:bg-amber-400 text-black text-xs uppercase tracking-wider font-extrabold px-7 py-3.5 inline-flex items-center justify-center gap-2 transition-all shadow-lg active:translate-y-0.5"
              >
                <span>{t.browseInventory}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#request-quote"
                className="border border-white/80 hover:border-amber-500 bg-black/30 hover:bg-black/50 text-white hover:text-amber-400 text-xs uppercase tracking-wider font-bold px-7 py-3.5 inline-flex items-center justify-center transition-all"
              >
                {t.requestQuote}
              </a>
            </div>

            {/* Quick Buyer Tools Action Bar */}
            <div className="pt-2 flex flex-wrap items-center gap-2 sm:gap-3 text-xs">
              <a
                href="#buyer-tools"
                className="bg-[#162030]/90 hover:bg-[#202c42] border border-neutral-700 hover:border-amber-500 text-neutral-200 hover:text-amber-400 px-3 py-1.5 flex items-center gap-1.5 transition-colors font-semibold"
              >
                <Calculator className="w-3.5 h-3.5 text-amber-500" />
                <span>Financing Calculator</span>
              </a>
              <a
                href="#buyer-tools"
                className="bg-[#162030]/90 hover:bg-[#202c42] border border-neutral-700 hover:border-amber-500 text-neutral-200 hover:text-amber-400 px-3 py-1.5 flex items-center gap-1.5 transition-colors font-semibold"
              >
                <Ship className="w-3.5 h-3.5 text-amber-500" />
                <span>Port Freight Estimator</span>
              </a>
              <a
                href="#buyer-tools"
                className="bg-[#162030]/90 hover:bg-[#202c42] border border-neutral-700 hover:border-amber-500 text-neutral-200 hover:text-amber-400 px-3 py-1.5 flex items-center gap-1.5 transition-colors font-semibold"
              >
                <RefreshCw className="w-3.5 h-3.5 text-amber-500" />
                <span>Instant Trade-In Valuation</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Hazard Chevron Stripe Divider */}
        <div className="absolute bottom-0 left-0 right-0 hazard-stripe z-20" />
      </section>

      {/* =========================================================================
          2. TRUST STATS BAR (Exact Screenshot 1: 12+ / 1,500+ / 40+ / 24/7)
      ========================================================================= */}
      <section className="bg-[#0b1019] text-white py-8 border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center divide-y lg:divide-y-0 lg:divide-x divide-neutral-800">
            <div className="py-2">
              <span className="text-3xl sm:text-4xl font-black text-amber-500 block">
                12+
              </span>
              <span className="text-[11px] font-bold uppercase tracking-widest text-neutral-400 mt-1 block">
                YEARS IN BUSINESS
              </span>
            </div>
            <div className="py-2">
              <span className="text-3xl sm:text-4xl font-black text-amber-500 block">
                1,500+
              </span>
              <span className="text-[11px] font-bold uppercase tracking-widest text-neutral-400 mt-1 block">
                MACHINES SOLD
              </span>
            </div>
            <div className="py-2">
              <span className="text-3xl sm:text-4xl font-black text-amber-500 block">
                40+
              </span>
              <span className="text-[11px] font-bold uppercase tracking-widest text-neutral-400 mt-1 block">
                COUNTRIES SERVED
              </span>
            </div>
            <div className="py-2">
              <span className="text-3xl sm:text-4xl font-black text-amber-500 block">
                24/7
              </span>
              <span className="text-[11px] font-bold uppercase tracking-widest text-neutral-400 mt-1 block">
                CUSTOMER SUPPORT
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. FEATURED INVENTORY ("EQUIPMENT READY TO SHIP" - Screenshots 1 & 4)
      ========================================================================= */}
      <section id="inventory" className="py-20 bg-[#f8f9fa] border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-black uppercase tracking-widest text-amber-500 block mb-1">
                {t.featuredInventory}
              </span>
              <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-neutral-900">
                {t.equipmentReady}
              </h2>
            </div>
            <Link
              to="/equipment"
              className="bg-[#242b35] hover:bg-neutral-800 text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 inline-flex items-center gap-2 self-start sm:self-auto transition-colors"
            >
              <span>{t.viewFullInventory}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* 6 Machinery Inventory Cards (Exact MITG fleet from screenshots) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {inventoryItems.map((item) => {
              const cleanPhone = (settings?.whatsapp_number || settings?.phone || '6452465248').replace(/[^0-9]/g, '');
              const whatsappText = encodeURIComponent(
                `Hello MITG Team, I am interested in purchasing the ${item.name} (${item.hours}) listed on your site.`
              );
              const whatsappUrl = `https://wa.me/${cleanPhone}?text=${whatsappText}`;

              return (
                <div
                  key={item.id}
                  className="bg-white border border-neutral-200 shadow-sm rounded-none overflow-hidden group hover:border-amber-500 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    {/* Image container with Year Badge & Quick View Click */}
                    <div
                      className="relative aspect-[4/3] bg-neutral-900 overflow-hidden cursor-pointer"
                      onClick={() => setSelectedQuickView(item)}
                    >
                      <img
                        src={item.image}
                        alt={`${item.model} ${item.title}`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {/* Yellow Year Pill Badge top-left (Matching Screenshot 1 & 4) */}
                      <div className="absolute top-3 left-3 bg-amber-500 text-black text-[11px] font-black px-2.5 py-0.5 shadow">
                        {item.year}
                      </div>

                      {/* Live Yard Availability Badge top-right */}
                      <div className="absolute top-3 right-3">
                        {item.availability === 'AVAILABLE' && (
                          <span className="inline-flex items-center gap-1.5 bg-emerald-950/90 text-emerald-400 border border-emerald-700 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 shadow-sm">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                            Ready to Ship
                          </span>
                        )}
                        {item.availability === 'IN_USE' && (
                          <span className="inline-flex items-center gap-1 bg-amber-950/90 text-amber-400 border border-amber-700 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 shadow-sm">
                            Under Contract
                          </span>
                        )}
                        {item.availability === 'MAINTENANCE' && (
                          <span className="inline-flex items-center gap-1 bg-neutral-900/90 text-neutral-300 border border-neutral-700 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 shadow-sm">
                            Inspecting
                          </span>
                        )}
                      </div>

                      {/* Quick View Hover Overlay */}
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                        <span className="bg-white text-black px-4 py-2 text-xs font-black uppercase tracking-wider flex items-center gap-1.5 shadow-xl">
                          <Eye className="w-4 h-4 text-amber-500" />
                          <span>Quick View &amp; 50-Pt Inspection</span>
                        </span>
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="p-5 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-500 block">
                          {item.model}
                        </span>
                        <button
                          type="button"
                          onClick={() => setSelectedQuickView(item)}
                          className="text-[10px] font-bold text-amber-600 hover:text-amber-700 hover:underline flex items-center gap-0.5 cursor-pointer"
                        >
                          <span>50-Pt Certified</span>
                          <ChevronRight className="w-3 h-3" />
                        </button>
                      </div>

                      <h3
                        onClick={() => setSelectedQuickView(item)}
                        className="text-base font-black uppercase tracking-tight text-neutral-900 group-hover:text-amber-600 transition-colors cursor-pointer"
                      >
                        {item.title}
                      </h3>
                    </div>
                  </div>

                  {/* Card Footer: Operating Hours, WhatsApp & Request Quote */}
                  <div className="p-5 pt-0 border-t border-neutral-100 mt-2 space-y-3">
                    <div className="flex items-center justify-between pt-2">
                      <div className="flex flex-col">
                        <span className="text-xs font-black text-neutral-600 flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-amber-500" />
                          {item.hours}
                        </span>
                        <a
                          href="#buyer-tools"
                          className="text-[10px] font-bold text-amber-600 hover:text-amber-700 hover:underline inline-flex items-center gap-1 mt-0.5"
                          title="Calculate monthly financing for this equipment"
                        >
                          <Calculator className="w-2.5 h-2.5" />
                          <span>Est. {formatEstMonthly(item.estMonthly)}</span>
                        </a>
                      </div>

                      {/* WhatsApp 1-Click Button */}
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-[#162030] hover:bg-[#20bd5a] hover:text-white text-neutral-200 text-[10px] font-bold uppercase tracking-wider py-1.5 px-2.5 transition-colors flex items-center gap-1 border border-neutral-700"
                        title="Direct WhatsApp chat about this machine"
                      >
                        <MessageCircle className="w-3.5 h-3.5 text-[#25D366] fill-current" />
                        <span>WhatsApp</span>
                      </a>
                    </div>

                    <button
                      type="button"
                      onClick={() => selectEquipmentForQuote(`${item.model} ${item.title}`)}
                      className="w-full bg-amber-500 hover:bg-amber-400 text-black text-[11px] font-black uppercase tracking-wider py-2.5 transition-all cursor-pointer shadow-sm active:translate-y-0.5 text-center"
                    >
                      REQUEST QUOTE
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          4. "FULL SERVICE DEALER" / WHAT WE DO (Exact Screenshots 4 & 5)
      ========================================================================= */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Centered Heading */}
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-black uppercase tracking-widest text-amber-500 block">
              WHAT WE DO
            </span>
            <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-neutral-900">
              FULL SERVICE DEALER
            </h2>
            <p className="text-neutral-500 text-sm sm:text-base leading-relaxed">
              From sourcing to shipping, we handle every step so you can focus on the job site.
            </p>
          </div>

          {/* 6 Capabilities Cards (Matching Screenshot 5) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {serviceFeatures.map((svc) => {
              const IconComp = svc.icon;
              return (
                <div
                  key={svc.title}
                  className={`p-8 border transition-all duration-300 ${
                    svc.highlight
                      ? 'border-amber-500 shadow-md bg-amber-50/20'
                      : 'border-neutral-200 hover:border-neutral-400 bg-white'
                  }`}
                >
                  {/* Yellow Icon Square */}
                  <div className="w-12 h-12 bg-amber-500 text-black flex items-center justify-center font-bold mb-6">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-black uppercase tracking-wider text-neutral-900 mb-2">
                    {svc.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-500 leading-relaxed mb-4">
                    {svc.description}
                  </p>

                  {/* Interactive Jump Trigger to Buyer Tool */}
                  {(svc.title === 'FINANCING OPTIONS' ||
                    svc.title === 'WORLDWIDE EXPORT' ||
                    svc.title === 'TRADE-INS WELCOME') && (
                    <a
                      href="#buyer-tools"
                      className="inline-flex items-center text-xs font-black uppercase tracking-wider text-amber-600 hover:text-amber-700 pt-3 border-t border-neutral-100 group"
                    >
                      <span>
                        {svc.title === 'FINANCING OPTIONS' && 'CALCULATE PAYMENT'}
                        {svc.title === 'WORLDWIDE EXPORT' && 'ESTIMATE FREIGHT'}
                        {svc.title === 'TRADE-INS WELCOME' && 'GET TRADE VALUE'}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 ml-1.5 group-hover:translate-x-1 transition-transform" />
                    </a>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          4B. INTERACTIVE BUYER CONVERSION TOOLS (Financing, Shipping & Trade-In)
      ========================================================================= */}
      <BuyerToolsSection onPreFillQuote={handlePreFillQuote} />

      {/* =========================================================================
          5. "ABOUT US" SECTION (Exact Screenshot 6: Heavy Iron & 2013 Founded Card)
      ========================================================================= */}
      <section id="about" className="py-24 bg-[#0c121e] text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Story Column */}
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-black uppercase tracking-widest text-amber-500 block">
                ABOUT US
              </span>
              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight leading-[1.08]">
                A DECADE OF MOVING <br />
                <span className="text-amber-500">HEAVY IRON.</span>
              </h2>
              <p className="text-neutral-300 text-sm sm:text-base leading-relaxed font-light max-w-xl">
                Machinery Inter Trade Group Inc. has been a trusted name in heavy construction equipment since 2013. From our Miami-area headquarters, we connect contractors, fleet managers and international buyers with the machines that get the job done.
              </p>

              {/* 4 Checkmark Bullets (Matching Screenshot 6) */}
              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-3 text-xs sm:text-sm text-neutral-200">
                  <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>Family-owned and operated since 2013</span>
                </div>
                <div className="flex items-center gap-3 text-xs sm:text-sm text-neutral-200">
                  <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>Strategically located in Medley, FL — minutes from Port of Miami</span>
                </div>
                <div className="flex items-center gap-3 text-xs sm:text-sm text-neutral-200">
                  <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>Multilingual team: English, Spanish, Portuguese</span>
                </div>
                <div className="flex items-center gap-3 text-xs sm:text-sm text-neutral-200">
                  <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>Hundreds of satisfied clients across the Americas</span>
                </div>
              </div>
            </div>

            {/* Right Big Yellow Founded Card (Matching Screenshot 6) */}
            <div className="lg:col-span-5 relative flex justify-center">
              {/* Offset Yellow Border Frame */}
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
                  <blockquote className="text-xs sm:text-sm italic font-medium leading-relaxed text-black/90">
                    “Quality machinery, fair pricing, and service that stands behind every sale.”
                  </blockquote>
                  <p className="text-xs font-black uppercase tracking-wider text-black">
                    — THE MITG TEAM
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          6. "GET IN TOUCH" / "REQUEST A QUOTE" (Exact Screenshot 3)
      ========================================================================= */}
      <section id="contact" className="py-24 bg-[#f8f9fa] border-t border-neutral-200 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Contact Information */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <span className="bg-amber-500 text-black text-[10px] font-black uppercase tracking-widest px-2.5 py-1 inline-block mb-3">
                  GET IN TOUCH
                </span>
                <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-neutral-900">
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
                      href={`tel:${settings?.phone?.replace(/[^0-9]/g, '') || '6452465248'}`}
                      className="text-xs sm:text-sm font-black text-neutral-900 hover:text-amber-600 transition-colors"
                    >
                      {settings?.phone || '(645) 246-5248'}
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
                      href={`mailto:${settings?.email || 'info@machineryintertrade.com'}`}
                      className="text-xs sm:text-sm font-black text-neutral-900 hover:text-amber-600 transition-colors"
                    >
                      {settings?.email || 'info@machineryintertrade.com'}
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
                      {settings?.address || '8145 NW 93rd St, Medley, FL 33166'}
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

              {/* Medley Yard Interactive Map Preview */}
              <div className="border border-neutral-200 bg-white p-2 shadow-sm">
                <div className="aspect-[16/9] w-full bg-neutral-200 overflow-hidden relative">
                  <iframe
                    title="MITG Medley Yard Location"
                    src="https://maps.google.com/maps?q=8145%20NW%2093rd%20St,%20Medley,%20FL%2033166&t=&z=13&ie=UTF8&iwloc=&output=embed"
                    className="w-full h-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <div className="pt-2 px-1 flex items-center justify-between text-[11px]">
                  <span className="font-bold text-neutral-600">20 mins from Port of Miami</span>
                  <a
                    href={settings?.google_maps_url || 'https://maps.google.com/?q=8145+NW+93rd+St,+Medley,+FL+33166'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-black text-amber-600 hover:text-amber-700 uppercase tracking-wider inline-flex items-center gap-1"
                  >
                    <span>Directions</span>
                    <ArrowRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Quote Request Form Card (Matching Screenshot 3) */}
            <div id="request-quote" className="lg:col-span-7 bg-white p-8 sm:p-10 border border-neutral-200 shadow-md">
              {formSuccess && (
                <div className="p-4 bg-green-50 border border-green-200 text-green-800 text-xs flex items-center gap-2 mb-6">
                  <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
                  <span>{formSuccess}</span>
                </div>
              )}

              {formError && (
                <div className="p-4 bg-red-50 border border-red-200 text-red-800 text-xs flex items-center gap-2 mb-6">
                  <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              <form onSubmit={handleQuoteSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={quoteForm.fullName}
                      onChange={(e) => setQuoteForm({ ...quoteForm, fullName: e.target.value })}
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
                      value={quoteForm.company}
                      onChange={(e) => setQuoteForm({ ...quoteForm, company: e.target.value })}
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
                      value={quoteForm.email}
                      onChange={(e) => setQuoteForm({ ...quoteForm, email: e.target.value })}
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
                      value={quoteForm.phone}
                      onChange={(e) => setQuoteForm({ ...quoteForm, phone: e.target.value })}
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
                    value={quoteForm.equipmentOfInterest}
                    onChange={(e) =>
                      setQuoteForm({ ...quoteForm, equipmentOfInterest: e.target.value })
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
                    value={quoteForm.message}
                    onChange={(e) => setQuoteForm({ ...quoteForm, message: e.target.value })}
                    placeholder="Tell us about your project and equipment needs..."
                    className="w-full border border-neutral-300 px-3.5 py-2.5 text-xs text-neutral-900 rounded-none focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={formLoading}
                    className="w-full bg-amber-500 hover:bg-amber-400 text-black text-xs font-black uppercase tracking-wider py-3.5 shadow-md transition-all cursor-pointer"
                  >
                    {formLoading ? 'SENDING REQUEST...' : 'SEND REQUEST'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Quick View Machine & 50-Point Inspection Modal */}
      <EquipmentDetailModal
        equipment={selectedQuickView}
        isOpen={Boolean(selectedQuickView)}
        onClose={() => setSelectedQuickView(null)}
        onRequestQuote={selectEquipmentForQuote}
        phone={settings?.phone}
        whatsappNumber={settings?.whatsapp_number || settings?.phone}
      />
    </div>
  );
};
