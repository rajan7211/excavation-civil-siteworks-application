import { useEffect, useMemo, useState } from 'react';
import type { FC } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  Clock,
  Wrench,
  ChevronRight,
  Phone,
  ShieldCheck,
  Globe,
  Search,
  Eye,
  MessageCircle,
  RotateCcw,
} from 'lucide-react';
import { getEquipment } from '../services/api';
import type { Equipment } from '../types';
import { EquipmentDetailModal } from '../components/EquipmentDetailModal';
import { EquipmentCompareDrawer } from '../components/EquipmentCompareDrawer';
import { usePreferences } from '../context/PreferencesContext';

export const EquipmentPage: FC = () => {
  const { formatSpecValue } = usePreferences();
  const [equipmentList, setEquipmentList] = useState<Equipment[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();

  // Search & Filter States
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [hoursFilter, setHoursFilter] = useState('All');
  const [sortBy, setSortBy] = useState('featured');

  // Interactive Quick View & Compare States
  const [selectedQuickView, setSelectedQuickView] = useState<Equipment | null>(null);
  const [compareList, setCompareList] = useState<Equipment[]>([]);

  const activeCategory = searchParams.get('category') || 'All';
  const categories = ['All', 'Excavators', 'Bulldozers', 'Loaders', 'Dump Trucks', 'Cranes'];
  const brands = ['All', 'Caterpillar', 'Komatsu', 'Volvo', 'Bobcat', 'Grove'];

  useEffect(() => {
    setLoading(true);
    getEquipment(activeCategory === 'All' ? undefined : activeCategory)
      .then((data) => setEquipmentList(data))
      .catch((err) => console.error('Failed to fetch equipment:', err))
      .finally(() => setLoading(false));
  }, [activeCategory]);

  const handleCategoryChange = (cat: string) => {
    if (cat === 'All') {
      searchParams.delete('category');
      setSearchParams(searchParams);
    } else {
      setSearchParams({ category: cat });
    }
  };

  // Helper: toggle comparison selection (max 3)
  const toggleCompare = (item: Equipment) => {
    if (compareList.some((c) => c.id === item.id)) {
      setCompareList(compareList.filter((c) => c.id !== item.id));
    } else {
      if (compareList.length >= 3) {
        alert('You can compare a maximum of 3 machines at a time.');
        return;
      }
      setCompareList([...compareList, item]);
    }
  };

  const handleRequestQuote = (equipmentName: string) => {
    window.location.href = `/?quoteMachine=${encodeURIComponent(equipmentName)}#request-quote`;
  };

  // Filter & Sort Logic
  const filteredEquipment = useMemo(() => {
    return equipmentList
      .filter((item) => {
        // 1. Search Query Filter
        if (searchTerm.trim()) {
          const q = searchTerm.toLowerCase();
          const matchName = item.name.toLowerCase().includes(q);
          const matchDesc = item.description?.toLowerCase().includes(q);
          const matchCat = item.category?.toLowerCase().includes(q);
          const matchSpecs = JSON.stringify(item.specifications || {}).toLowerCase().includes(q);
          if (!matchName && !matchDesc && !matchCat && !matchSpecs) return false;
        }

        // 2. Brand Filter
        if (selectedBrand !== 'All') {
          const nameLower = item.name.toLowerCase();
          if (selectedBrand === 'Caterpillar' && !nameLower.includes('cat') && !nameLower.includes('caterpillar')) {
            return false;
          }
          if (selectedBrand !== 'Caterpillar' && !nameLower.includes(selectedBrand.toLowerCase())) {
            return false;
          }
        }

        // 3. Operating Hours Filter
        if (hoursFilter !== 'All') {
          const hoursStr = (item.specifications as Record<string, string>)?.Hours || '';
          const hoursNum = parseInt(hoursStr.replace(/[^0-9]/g, ''), 10) || 0;

          if (hoursFilter === 'under2000' && hoursNum >= 2000) return false;
          if (hoursFilter === '2000to5000' && (hoursNum < 2000 || hoursNum > 5000)) return false;
          if (hoursFilter === 'over5000' && hoursNum <= 5000) return false;
        }

        return true;
      })
      .sort((a, b) => {
        const specsA = (a.specifications as Record<string, string>) || {};
        const specsB = (b.specifications as Record<string, string>) || {};

        if (sortBy === 'lowest-hours') {
          const hA = parseInt(specsA.Hours?.replace(/[^0-9]/g, '') || '999999', 10);
          const hB = parseInt(specsB.Hours?.replace(/[^0-9]/g, '') || '999999', 10);
          return hA - hB;
        }

        if (sortBy === 'newest-year') {
          const yA = parseInt(specsA.Year || a.name.match(/\b(20\d\d)\b/)?.[0] || '2000', 10);
          const yB = parseInt(specsB.Year || b.name.match(/\b(20\d\d)\b/)?.[0] || '2000', 10);
          return yB - yA;
        }

        return a.order - b.order;
      });
  }, [equipmentList, searchTerm, selectedBrand, hoursFilter, sortBy]);

  const resetAllFilters = () => {
    setSearchTerm('');
    setSelectedBrand('All');
    setHoursFilter('All');
    setSortBy('featured');
    handleCategoryChange('All');
  };

  const getStatusBadge = (availability: string) => {
    switch (availability) {
      case 'AVAILABLE':
        return (
          <span className="inline-flex items-center gap-1.5 bg-emerald-950/90 text-emerald-400 border border-emerald-700 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Ready to Ship
          </span>
        );
      case 'IN_USE':
        return (
          <span className="inline-flex items-center gap-1.5 bg-amber-950/90 text-amber-400 border border-amber-700 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 shadow-sm">
            <Clock className="w-3 h-3 text-amber-400" />
            Under Contract
          </span>
        );
      case 'MAINTENANCE':
        return (
          <span className="inline-flex items-center gap-1.5 bg-neutral-900 text-neutral-400 border border-neutral-700 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 shadow-sm">
            <Wrench className="w-3 h-3 text-neutral-400" />
            Inspecting
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Banner (Matching MITG Dark Navy Theme) */}
      <section className="bg-[#0c121e] text-white py-14 lg:py-18 border-b border-neutral-800 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-amber-500 font-bold mb-3">
            <Link to="/" className="text-neutral-400 hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-neutral-600" />
            <span>Heavy Equipment Fleet</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-black uppercase tracking-widest text-amber-500 block">
                FEATURED INVENTORY
              </span>
              <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white leading-tight">
                EQUIPMENT READY TO SHIP
              </h1>
              <p className="text-neutral-300 text-xs sm:text-sm font-light leading-relaxed">
                Excavators, bulldozers, wheel loaders, articulated haulers, and cranes inspected and certified ready for immediate domestic delivery or worldwide export from Medley, Florida.
              </p>
            </div>

            {/* Quick Stats Pill */}
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-wider text-neutral-300">
              <span className="flex items-center gap-1.5 bg-[#162030] px-3 py-2 border border-neutral-700">
                <ShieldCheck className="w-4 h-4 text-amber-500" /> 50-Point Certified Inspection
              </span>
              <span className="flex items-center gap-1.5 bg-[#162030] px-3 py-2 border border-neutral-700">
                <Globe className="w-4 h-4 text-amber-500" /> Port of Miami Ocean Freight
              </span>
            </div>
          </div>
        </div>

        {/* Hazard Stripe Divider */}
        <div className="hazard-stripe absolute bottom-0 left-0 right-0" />
      </section>

      {/* Interactive Filter & Search Control Center */}
      <section className="bg-neutral-100 border-b border-neutral-200 sticky top-20 z-20 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 space-y-3">
          {/* Top Bar: Search Input + Sorting */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            {/* Live Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search machine model, CAT 336, Komatsu, Excavator..."
                className="w-full bg-white border border-neutral-300 pl-10 pr-4 py-2 text-xs text-neutral-900 rounded-none focus:outline-none focus:border-amber-500 shadow-sm"
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700 text-xs font-bold"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Hours Filter & Sort Controls */}
            <div className="flex items-center gap-2 overflow-x-auto">
              {/* Hours Dropdown */}
              <div className="flex items-center gap-1 bg-white border border-neutral-300 px-2.5 py-1.5 shadow-sm text-xs">
                <Clock className="w-3.5 h-3.5 text-amber-500" />
                <span className="text-[11px] font-bold text-neutral-500 uppercase mr-1">Hours:</span>
                <select
                  value={hoursFilter}
                  onChange={(e) => setHoursFilter(e.target.value)}
                  className="bg-transparent font-bold text-neutral-800 text-xs focus:outline-none cursor-pointer"
                >
                  <option value="All">All Hours</option>
                  <option value="under2000">&lt; 2,000 hrs (Low)</option>
                  <option value="2000to5000">2,000 – 5,000 hrs</option>
                  <option value="over5000">5,000+ hrs</option>
                </select>
              </div>

              {/* Sort Dropdown */}
              <div className="flex items-center gap-1 bg-white border border-neutral-300 px-2.5 py-1.5 shadow-sm text-xs">
                <span className="text-[11px] font-bold text-neutral-500 uppercase mr-1">Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-transparent font-bold text-neutral-800 text-xs focus:outline-none cursor-pointer"
                >
                  <option value="featured">Featured First</option>
                  <option value="lowest-hours">Lowest Hours</option>
                  <option value="newest-year">Newest Year</option>
                </select>
              </div>

              {/* Reset Button */}
              {(searchTerm || selectedBrand !== 'All' || hoursFilter !== 'All' || activeCategory !== 'All') && (
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="px-2.5 py-1.5 bg-neutral-200 hover:bg-neutral-300 text-neutral-700 text-xs font-bold uppercase tracking-wider flex items-center gap-1 cursor-pointer transition-colors"
                  title="Reset all filters"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>

          {/* Bottom Bar: Equipment Categories & Brand Pills */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1 border-t border-neutral-200">
            {/* Category Tabs */}
            <div className="flex items-center overflow-x-auto gap-1.5 no-scrollbar py-0.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-500 mr-1 shrink-0">
                Class:
              </span>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleCategoryChange(cat)}
                  className={`px-3 py-1 text-[11px] font-bold uppercase tracking-wider transition-all shrink-0 cursor-pointer ${
                    activeCategory === cat
                      ? 'bg-amber-500 text-black font-black shadow-sm'
                      : 'bg-white text-neutral-700 hover:bg-neutral-200 border border-neutral-300'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Brand Pills */}
            <div className="flex items-center overflow-x-auto gap-1.5 no-scrollbar py-0.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-500 mr-1 shrink-0">
                Make:
              </span>
              {brands.map((b) => (
                <button
                  key={b}
                  onClick={() => setSelectedBrand(b)}
                  className={`px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider transition-all shrink-0 cursor-pointer ${
                    selectedBrand === b
                      ? 'bg-[#162030] text-amber-400 border border-amber-500 font-black'
                      : 'bg-white text-neutral-600 hover:bg-neutral-200 border border-neutral-300'
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Equipment Fleet Grid */}
      <section className="py-12 sm:py-16 bg-[#f8f9fa]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {/* Results Summary Bar */}
          <div className="flex items-center justify-between text-xs text-neutral-500 border-b border-neutral-200 pb-3">
            <span>
              Showing <strong>{filteredEquipment.length}</strong> machines ready to ship in Medley, FL
            </span>
            <span className="text-[11px] hidden sm:inline-block">
              Click <strong>Quick View</strong> for full 50-point inspection details
            </span>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="animate-pulse bg-neutral-200 h-96 border border-neutral-300" />
              ))}
            </div>
          ) : filteredEquipment.length === 0 ? (
            <div className="text-center py-20 bg-white border border-neutral-200 p-8 shadow-sm space-y-4">
              <p className="text-neutral-600 text-sm font-semibold">
                No machinery matches your selected filters ({searchTerm || selectedBrand || activeCategory}).
              </p>
              <button
                type="button"
                onClick={resetAllFilters}
                className="px-6 py-2.5 bg-amber-500 text-black text-xs font-black uppercase tracking-wider hover:bg-amber-400 transition-colors shadow"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredEquipment.map((item) => {
                const specs = (item.specifications as Record<string, string>) || {};
                const year = specs.Year || (item.name.match(/\b(19\d\d|20\d\d)\b/) ? item.name.match(/\b(19\d\d|20\d\d)\b/)![0] : '2022');
                const hours = specs.Hours || 'Low Hours';
                const isCompared = compareList.some((c) => c.id === item.id);

                const cleanPhone = '16452465248';
                const whatsappText = encodeURIComponent(
                  `Hi MITG, I am interested in the ${item.name} (${hours}) listed on your site.`
                );
                const whatsappUrl = `https://wa.me/${cleanPhone}?text=${whatsappText}`;

                return (
                  <article
                    key={item.id}
                    className="bg-white border border-neutral-200 hover:border-amber-500 transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-sm hover:shadow-lg group"
                  >
                    <div>
                      {/* Image container with Year Badge */}
                      <div className="relative aspect-[4/3] overflow-hidden bg-neutral-900 cursor-pointer" onClick={() => setSelectedQuickView(item)}>
                        <img
                          src={
                            item.image ||
                            '/images/mitg/cat-336-excavator.jpg'
                          }
                          alt={item.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                        />
                        {/* Yellow Year Pill Badge top-left */}
                        <div className="absolute top-3 left-3 bg-amber-500 text-black text-[11px] font-black px-2.5 py-0.5 shadow">
                          {year}
                        </div>
                        <div className="absolute top-3 right-3">
                          {getStatusBadge(item.availability)}
                        </div>

                        {/* Quick View Hover Pill */}
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                          <span className="bg-white text-black px-4 py-2 text-xs font-black uppercase tracking-wider flex items-center gap-1.5 shadow-xl">
                            <Eye className="w-4 h-4 text-amber-500" />
                            <span>Quick View &amp; Specs</span>
                          </span>
                        </div>

                        <div className="absolute bottom-3 right-3 bg-black/85 backdrop-blur-sm text-neutral-300 text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 border border-neutral-700">
                          {item.category}
                        </div>
                      </div>

                      {/* Machine Details */}
                      <div className="p-5">
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-500 block">
                            {item.name.split(' ').slice(0, 3).join(' ')}
                          </span>

                          {/* Compare Checkbox */}
                          <label className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-neutral-500 hover:text-amber-600 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={isCompared}
                              onChange={() => toggleCompare(item)}
                              className="rounded-none border-neutral-300 text-amber-500 focus:ring-0 cursor-pointer"
                            />
                            <span>Compare</span>
                          </label>
                        </div>

                        <h2
                          onClick={() => setSelectedQuickView(item)}
                          className="text-base sm:text-lg font-black uppercase tracking-tight text-neutral-900 group-hover:text-amber-600 transition-colors mb-2 cursor-pointer line-clamp-1"
                        >
                          {item.name}
                        </h2>

                        <p className="text-neutral-600 text-xs line-clamp-2 leading-relaxed mb-4">
                          {item.description}
                        </p>

                        {/* Technical Specifications Highlights */}
                        {item.specifications && Object.keys(item.specifications).length > 0 && (
                          <div className="bg-neutral-50 border border-neutral-200 p-3 space-y-1 text-xs">
                            {Object.entries(item.specifications)
                              .filter(([k]) => k !== 'Year' && k !== 'Hours')
                              .slice(0, 3)
                              .map(([key, val]) => (
                                <div key={key} className="flex items-center justify-between py-0.5 border-b border-neutral-200/60 last:border-0 text-[11px]">
                                  <span className="text-neutral-500 uppercase tracking-wider text-[10px]">
                                    {key.replace(/([A-Z])/g, ' $1').trim()}:
                                  </span>
                                  <span className="font-bold text-neutral-900">{formatSpecValue(String(val))}</span>
                                </div>
                              ))}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Card Footer: Hours & Dual Action Buttons */}
                    <div className="p-5 pt-0 border-t border-neutral-100 mt-2">
                      <div className="flex items-center justify-between py-2">
                        <span className="text-xs font-black text-neutral-600 flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-amber-500" />
                          {hours}
                        </span>

                        <button
                          type="button"
                          onClick={() => setSelectedQuickView(item)}
                          className="text-[11px] font-bold text-amber-600 hover:text-amber-700 hover:underline flex items-center gap-1 cursor-pointer"
                        >
                          <span>50-Pt Inspection</span>
                          <ChevronRight className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="grid grid-cols-2 gap-2 pt-1">
                        {/* WhatsApp Direct 1-Click */}
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-[#162030] hover:bg-[#20bd5a] hover:text-white text-neutral-200 text-[10px] font-bold uppercase tracking-wider py-2 px-2 transition-colors flex items-center justify-center gap-1 border border-neutral-700"
                          title="Chat about this machine on WhatsApp"
                        >
                          <MessageCircle className="w-3.5 h-3.5 text-[#25D366] fill-current" />
                          <span>WhatsApp</span>
                        </a>

                        {/* Request Quote Button */}
                        <button
                          type="button"
                          onClick={() => handleRequestQuote(item.name)}
                          className="bg-amber-500 hover:bg-amber-400 text-black text-[11px] font-black uppercase tracking-wider py-2 px-2 transition-all cursor-pointer shadow-sm active:translate-y-0.5 text-center"
                        >
                          REQUEST QUOTE
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Global Sourcing & Transport Banner */}
      <section className="bg-[#0c121e] text-white py-16 border-t border-neutral-800 relative">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-500">
            WORLDWIDE HEAVY IRON DEALER &amp; EXPORT
          </span>
          <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tight">
            Looking for a Specific Machine or International Shipment?
          </h2>
          <p className="text-neutral-300 text-sm sm:text-base max-w-2xl mx-auto font-light leading-relaxed">
            Can't find the exact model or tonnage you need? Our Miami sourcing team locates, inspects, and ships premium machinery worldwide.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-4">
            <Link
              to="/quote"
              className="bg-amber-500 hover:bg-amber-400 text-black text-xs uppercase tracking-wider font-extrabold py-3.5 px-8 shadow-md"
            >
              REQUEST CUSTOM SOURCING
              <ArrowRight className="w-4 h-4 ml-1.5 inline-block" />
            </Link>
            <a
              href="tel:6452465248"
              className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-neutral-200 hover:text-white px-6 py-3.5 border border-neutral-700 hover:border-amber-500 transition-colors bg-[#162030]"
            >
              <Phone className="w-4 h-4 text-amber-500 mr-2" />
              Direct Sales Desk: (645) 246-5248
            </a>
          </div>
        </div>
        <div className="hazard-stripe absolute bottom-0 left-0 right-0" />
      </section>

      {/* Quick View Modal */}
      <EquipmentDetailModal
        equipment={selectedQuickView}
        isOpen={Boolean(selectedQuickView)}
        onClose={() => setSelectedQuickView(null)}
        onRequestQuote={handleRequestQuote}
      />

      {/* Side-by-Side Compare Drawer */}
      <EquipmentCompareDrawer
        selectedEquipment={compareList}
        onRemove={(id) => setCompareList(compareList.filter((c) => c.id !== id))}
        onClear={() => setCompareList([])}
        onRequestQuote={handleRequestQuote}
      />
    </div>
  );
};
