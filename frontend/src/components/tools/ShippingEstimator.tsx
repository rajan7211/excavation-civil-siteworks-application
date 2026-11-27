import { useState } from 'react';
import type { FC } from 'react';
import {
  Ship,
  Clock,
  CheckCircle2,
  ArrowRight,
  MapPin,
  Anchor,
} from 'lucide-react';

interface ShippingEstimatorProps {
  onBookFreight?: (details: {
    destination: string;
    machineClass: string;
    transitTime: string;
    method: string;
    estRange: string;
  }) => void;
}

export const ShippingEstimator: FC<ShippingEstimatorProps> = ({ onBookFreight }) => {
  const [selectedPortId, setSelectedPortId] = useState<string>('cartagena');
  const [machineCategory, setMachineCategory] = useState<string>('excavator-30t');

  const destinations = [
    {
      id: 'cartagena',
      name: 'Port of Cartagena, Colombia',
      region: 'Latin America',
      transitTime: '4 – 7 Days',
      method: 'Ocean RoRo / Flat-Rack',
      baseMin: 2800,
      baseMax: 3900,
      departurePort: 'Port of Miami / Port Everglades',
      flag: '🇨🇴',
    },
    {
      id: 'santos',
      name: 'Port of Santos, Brazil',
      region: 'Latin America',
      transitTime: '14 – 18 Days',
      method: 'Ocean RoRo Carrier',
      baseMin: 4800,
      baseMax: 6500,
      departurePort: 'Port of Miami, FL',
      flag: '🇧🇷',
    },
    {
      id: 'callao',
      name: 'Port of Callao, Peru',
      region: 'Latin America',
      transitTime: '10 – 14 Days',
      method: 'Ocean RoRo / 40ft FR',
      baseMin: 3900,
      baseMax: 5400,
      departurePort: 'Port of Miami, FL',
      flag: '🇵🇪',
    },
    {
      id: 'santo-domingo',
      name: 'Port of Santo Domingo, Dominican Republic',
      region: 'Caribbean',
      transitTime: '2 – 4 Days',
      method: 'Direct RoRo Barge / Container',
      baseMin: 1800,
      baseMax: 2600,
      departurePort: 'Port of Miami, FL',
      flag: '🇩🇴',
    },
    {
      id: 'kingston',
      name: 'Port of Kingston, Jamaica',
      region: 'Caribbean',
      transitTime: '2 – 4 Days',
      method: 'Direct Ocean RoRo',
      baseMin: 1900,
      baseMax: 2700,
      departurePort: 'Port of Miami, FL',
      flag: '🇯🇲',
    },
    {
      id: 'puerto-cortes',
      name: 'Puerto Cortés, Honduras',
      region: 'Central America',
      transitTime: '3 – 5 Days',
      method: 'Ocean RoRo Carrier',
      baseMin: 2200,
      baseMax: 3100,
      departurePort: 'Port of Miami, FL',
      flag: '🇭🇳',
    },
    {
      id: 'veracruz',
      name: 'Port of Veracruz, Mexico',
      region: 'Central America',
      transitTime: '5 – 8 Days',
      method: 'Gulf Ocean Carrier',
      baseMin: 2500,
      baseMax: 3600,
      departurePort: 'Port of Miami / Tampa',
      flag: '🇲🇽',
    },
    {
      id: 'san-antonio',
      name: 'Port of San Antonio / Valparaiso, Chile',
      region: 'Latin America',
      transitTime: '16 – 22 Days',
      method: 'Ocean RoRo Carrier',
      baseMin: 5200,
      baseMax: 7100,
      departurePort: 'Port of Miami, FL',
      flag: '🇨🇱',
    },
    {
      id: 'antwerp-rotterdam',
      name: 'Port of Antwerp / Rotterdam, Europe',
      region: 'Europe',
      transitTime: '12 – 16 Days',
      method: 'Transatlantic RoRo',
      baseMin: 5500,
      baseMax: 7800,
      departurePort: 'Port of Miami / Savannah',
      flag: '🇪🇺',
    },
    {
      id: 'jebel-ali',
      name: 'Port of Jebel Ali, Dubai (UAE)',
      region: 'Middle East',
      transitTime: '24 – 30 Days',
      method: 'Global Ocean Liner',
      baseMin: 7200,
      baseMax: 9800,
      departurePort: 'Port of Miami, FL',
      flag: '🇦🇪',
    },
    {
      id: 'florida-local',
      name: 'Direct Florida Job-Site Delivery',
      region: 'Domestic USA',
      transitTime: 'Same Day – 24 Hours',
      method: 'Company Heavy Lowboy',
      baseMin: 650,
      baseMax: 1400,
      departurePort: 'Medley, FL Yard',
      flag: '🇺🇸',
    },
    {
      id: 'southeast-regional',
      name: 'US Southeast (GA, AL, NC, SC, TN)',
      region: 'Domestic USA',
      transitTime: '2 – 3 Days',
      method: 'Interstate Heavy Haul Lowboy',
      baseMin: 1800,
      baseMax: 3200,
      departurePort: 'Medley, FL Yard',
      flag: '🇺🇸',
    },
  ];

  const machineCategories = [
    {
      id: 'excavator-30t',
      name: 'Heavy Excavator / Crawler Dozer (20T – 40T)',
      example: 'CAT 336 / Komatsu D65',
      multiplier: 1.0,
      weightRange: '20,000 – 38,000 kg',
    },
    {
      id: 'loader-hauler',
      name: 'Wheel Loader / Articulated Hauler',
      example: 'CAT 966M / Volvo A40G',
      multiplier: 1.15,
      weightRange: '24,000 – 42,000 kg',
    },
    {
      id: 'skid-steer',
      name: 'Skid Steer / Compact Track Loader',
      example: 'Bobcat S770 / Mini Excavator',
      multiplier: 0.55,
      weightRange: '3,500 – 8,000 kg',
    },
    {
      id: 'mobile-crane',
      name: 'Rough Terrain Mobile Crane',
      example: 'Grove RT540E (40-Ton)',
      multiplier: 1.35,
      weightRange: '30,000 – 45,000 kg',
    },
  ];

  const currentPort = destinations.find((d) => d.id === selectedPortId) || destinations[0];
  const currentMachine = machineCategories.find((m) => m.id === machineCategory) || machineCategories[0];

  const estMin = Math.round(currentPort.baseMin * currentMachine.multiplier);
  const estMax = Math.round(currentPort.baseMax * currentMachine.multiplier);
  const estRangeStr = `$${estMin.toLocaleString()} – $${estMax.toLocaleString()} USD`;

  const handleBookClick = () => {
    if (onBookFreight) {
      onBookFreight({
        destination: currentPort.name,
        machineClass: currentMachine.name,
        transitTime: currentPort.transitTime,
        method: currentPort.method,
        estRange: estRangeStr,
      });
    } else {
      const el = document.getElementById('request-quote');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="bg-white border border-neutral-200 shadow-lg">
      {/* Header Bar */}
      <div className="bg-[#0c121e] text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-2 border-amber-500">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-amber-500 text-black flex items-center justify-center font-black">
            <Ship className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] font-black uppercase tracking-widest text-amber-500 block">
              PORT LOGISTICS &amp; OCEAN FREIGHT
            </span>
            <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white">
              WORLDWIDE SHIPPING &amp; FREIGHT ESTIMATOR
            </h3>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs text-neutral-300 bg-[#162030] px-3.5 py-1.5 border border-neutral-700">
          <Anchor className="w-4 h-4 text-amber-500" />
          <span>Minutes from Port of Miami &amp; Port Everglades</span>
        </div>
      </div>

      <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Left Inputs Column */}
        <div className="lg:col-span-7 space-y-6">
          {/* Destination Port Select */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-neutral-800 mb-2 flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-amber-500" />
              <span>Select Destination Port / Job-Site Region:</span>
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[290px] overflow-y-auto pr-1">
              {destinations.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setSelectedPortId(d.id)}
                  className={`p-3 text-left border transition-all cursor-pointer flex items-center justify-between ${
                    selectedPortId === d.id
                      ? 'border-amber-500 bg-amber-50/40 shadow-sm ring-1 ring-amber-500'
                      : 'border-neutral-200 hover:border-neutral-400 bg-white'
                  }`}
                >
                  <div className="truncate pr-2">
                    <span className="text-sm mr-1.5">{d.flag}</span>
                    <span className="text-xs font-black text-neutral-900 block truncate">
                      {d.name.split(',')[0]}
                    </span>
                    <span className="text-[10px] text-neutral-500 uppercase tracking-wider block">
                      {d.region} • {d.transitTime}
                    </span>
                  </div>
                  {selectedPortId === d.id && (
                    <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Machine Category Class */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-neutral-800 mb-2">
              Select Equipment Tonnage &amp; Dimensions:
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {machineCategories.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMachineCategory(m.id)}
                  className={`p-3 text-left border transition-all cursor-pointer ${
                    machineCategory === m.id
                      ? 'border-amber-500 bg-[#0c121e] text-white shadow-sm'
                      : 'border-neutral-200 hover:border-neutral-400 bg-neutral-50 text-neutral-800'
                  }`}
                >
                  <span
                    className={`text-xs font-black uppercase tracking-tight block ${
                      machineCategory === m.id ? 'text-amber-400' : 'text-neutral-900'
                    }`}
                  >
                    {m.name}
                  </span>
                  <span
                    className={`text-[10px] block mt-0.5 ${
                      machineCategory === m.id ? 'text-neutral-300' : 'text-neutral-500'
                    }`}
                  >
                    e.g. {m.example} ({m.weightRange})
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Output & Breakdown Column */}
        <div className="lg:col-span-5 flex flex-col justify-between bg-[#f8f9fa] border border-neutral-200 p-6 sm:p-8">
          <div className="space-y-6">
            <span className="text-[10px] font-black uppercase tracking-widest text-amber-600 block">
              ESTIMATED FREIGHT &amp; LOGISTICS
            </span>

            {/* Price Range Banner */}
            <div className="border-b border-neutral-200 pb-5">
              <span className="text-3xl sm:text-4xl font-black tracking-tight text-neutral-900 block">
                {estRangeStr}
              </span>
              <p className="text-xs text-neutral-500 mt-1 font-medium">
                Ocean / freight estimate to {currentPort.name.split(',')[0]}
              </p>
            </div>

            {/* Routing Specs */}
            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between py-1 border-b border-neutral-200/70">
                <span className="text-neutral-500 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-amber-500" /> Transit Time:
                </span>
                <span className="font-black text-neutral-900">{currentPort.transitTime}</span>
              </div>
              <div className="flex items-center justify-between py-1 border-b border-neutral-200/70">
                <span className="text-neutral-500 flex items-center gap-1.5">
                  <Ship className="w-3.5 h-3.5 text-amber-500" /> Carrier Method:
                </span>
                <span className="font-bold text-neutral-900">{currentPort.method}</span>
              </div>
              <div className="flex items-center justify-between py-1 border-b border-neutral-200/70">
                <span className="text-neutral-500 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-amber-500" /> Loading Port:
                </span>
                <span className="font-bold text-neutral-900">{currentPort.departurePort}</span>
              </div>
            </div>

            {/* Included in Every Shipment */}
            <div className="space-y-2 pt-2 border-t border-neutral-200">
              <span className="text-[10px] font-black uppercase tracking-widest text-neutral-500 block">
                INCLUDED IN MITG EXPORT SERVICE:
              </span>
              <div className="flex items-center gap-2 text-[11px] text-neutral-700">
                <CheckCircle2 className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                <span>Full US Customs AES Export Filing &amp; Bill of Lading</span>
              </div>
              <div className="flex items-center gap-2 text-[11px] text-neutral-700">
                <CheckCircle2 className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                <span>Medley yard to Port of Miami lowboy terminal transport</span>
              </div>
              <div className="flex items-center gap-2 text-[11px] text-neutral-700">
                <CheckCircle2 className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                <span>Port handling, equipment lash-down &amp; safety inspection</span>
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <div className="pt-6">
            <button
              type="button"
              onClick={handleBookClick}
              className="w-full bg-amber-500 hover:bg-amber-400 text-black text-xs font-black uppercase tracking-wider py-4 shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer active:translate-y-0.5"
            >
              <span>LOCK IN FREIGHT RATE &amp; REQUEST BOOKING</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <p className="text-[10px] text-center text-neutral-400 mt-2">
              Rates subject to ocean carrier schedule &amp; bunker fuel adjustment at time of booking.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};