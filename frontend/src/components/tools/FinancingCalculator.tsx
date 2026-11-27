import { useState, useMemo } from 'react';
import type { FC } from 'react';
import { Calculator, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';

interface FinancingCalculatorProps {
  initialPrice?: number;
  initialEquipment?: string;
  onApply?: (details: {
    equipment: string;
    price: number;
    downPayment: number;
    termMonths: number;
    interestRate: number;
    monthlyPayment: number;
  }) => void;
}

export const FinancingCalculator: FC<FinancingCalculatorProps> = ({
  initialPrice = 165000,
  initialEquipment = '2021 CAT 336 Hydraulic Excavator',
  onApply,
}) => {
  const [price, setPrice] = useState<number>(initialPrice);
  const [downPercent, setDownPercent] = useState<number>(20);
  const [termMonths, setTermMonths] = useState<number>(48);
  const [interestRate, setInterestRate] = useState<number>(6.99);
  const [equipmentName, setEquipmentName] = useState<string>(initialEquipment);

  const presets = [
    { label: 'Bobcat Skid Steer', price: 48000 },
    { label: 'Komatsu D65 Dozer', price: 135000 },
    { label: 'CAT 336 Excavator', price: 165000 },
    { label: 'CAT 966M Loader', price: 185000 },
    { label: 'Volvo A40G Hauler', price: 245000 },
    { label: 'Grove RT540E Crane', price: 320000 },
  ];

  const termOptions = [24, 36, 48, 60, 72];

  const calculations = useMemo(() => {
    const downPayment = Math.round((price * downPercent) / 100);
    const principal = Math.max(0, price - downPayment);
    const monthlyRate = interestRate / 100 / 12;

    let monthlyPayment = 0;
    if (principal > 0 && termMonths > 0) {
      if (monthlyRate === 0) {
        monthlyPayment = principal / termMonths;
      } else {
        monthlyPayment =
          (principal * (monthlyRate * Math.pow(1 + monthlyRate, termMonths))) /
          (Math.pow(1 + monthlyRate, termMonths) - 1);
      }
    }

    const totalPaid = monthlyPayment * termMonths + downPayment;
    const totalInterest = Math.max(0, totalPaid - price);

    return {
      downPayment,
      principal,
      monthlyPayment: Math.round(monthlyPayment),
      totalPaid: Math.round(totalPaid),
      totalInterest: Math.round(totalInterest),
    };
  }, [price, downPercent, termMonths, interestRate]);

  const handleApplyClick = () => {
    if (onApply) {
      onApply({
        equipment: equipmentName,
        price,
        downPayment: calculations.downPayment,
        termMonths,
        interestRate,
        monthlyPayment: calculations.monthlyPayment,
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
            <Calculator className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] font-black uppercase tracking-widest text-amber-500 block">
              COMMERCIAL CAPITAL &amp; LEASING
            </span>
            <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white">
              EQUIPMENT FINANCING CALCULATOR
            </h3>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs text-neutral-300 bg-[#162030] px-3.5 py-1.5 border border-neutral-700">
          <ShieldCheck className="w-4 h-4 text-amber-500" />
          <span>Competitive Dealer Rates from 6.49% APR</span>
        </div>
      </div>

      <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Left Inputs Column */}
        <div className="lg:col-span-7 space-y-6">
          {/* Quick Machinery Presets */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-600 mb-2">
              Quick Select Equipment Benchmark:
            </label>
            <div className="flex flex-wrap gap-2">
              {presets.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => {
                    setPrice(p.price);
                    setEquipmentName(p.label);
                  }}
                  className={`px-3 py-1.5 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    price === p.price
                      ? 'bg-amber-500 text-black shadow-sm font-black'
                      : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200 border border-neutral-300'
                  }`}
                >
                  {p.label} (${(p.price / 1000).toFixed(0)}k)
                </button>
              ))}
            </div>
          </div>

          {/* Machine Name & Purchase Price */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-800 mb-1">
                Equipment Description
              </label>
              <input
                type="text"
                value={equipmentName}
                onChange={(e) => setEquipmentName(e.target.value)}
                placeholder="e.g. 2021 CAT 336 Excavator"
                className="w-full border border-neutral-300 px-3.5 py-2.5 text-xs text-neutral-900 rounded-none focus:outline-none focus:border-amber-500 font-medium"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-800 mb-1">
                Equipment Price ($ USD)
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-neutral-500 text-xs font-bold">$</span>
                <input
                  type="number"
                  min={10000}
                  max={2000000}
                  step={5000}
                  value={price}
                  onChange={(e) => setPrice(Number(e.target.value) || 0)}
                  className="w-full border border-neutral-300 pl-7 pr-3.5 py-2.5 text-xs text-neutral-900 rounded-none focus:outline-none focus:border-amber-500 font-bold"
                />
              </div>
            </div>
          </div>

          {/* Down Payment Slider */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-bold">
              <span className="text-neutral-800 uppercase tracking-wider">
                Down Payment: {downPercent}%
              </span>
              <span className="text-amber-600 font-black">
                ${calculations.downPayment.toLocaleString()} USD
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={50}
              step={5}
              value={downPercent}
              onChange={(e) => setDownPercent(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-neutral-400 font-semibold">
              <span>0% (Full Finance)</span>
              <span>20% (Standard)</span>
              <span>50%</span>
            </div>
          </div>

          {/* Loan Term Selection */}
          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-neutral-800">
              Financing Term (Months)
            </label>
            <div className="grid grid-cols-5 gap-2">
              {termOptions.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTermMonths(t)}
                  className={`py-2 text-xs font-bold uppercase tracking-wider text-center transition-all cursor-pointer ${
                    termMonths === t
                      ? 'bg-[#0c121e] text-amber-400 border-2 border-amber-500 font-black'
                      : 'bg-neutral-50 text-neutral-700 hover:bg-neutral-100 border border-neutral-300'
                  }`}
                >
                  {t} mo
                </button>
              ))}
            </div>
          </div>

          {/* Estimated APR Slider */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-bold">
              <span className="text-neutral-800 uppercase tracking-wider">
                Estimated APR Interest Rate
              </span>
              <span className="text-neutral-900 font-black">{interestRate.toFixed(2)}%</span>
            </div>
            <input
              type="range"
              min={4.99}
              max={14.99}
              step={0.25}
              value={interestRate}
              onChange={(e) => setInterestRate(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-neutral-400 font-semibold">
              <span>4.99% (Tier 1 Fleet)</span>
              <span>7.99% (Average)</span>
              <span>14.99%</span>
            </div>
          </div>
        </div>

        {/* Right Output Card */}
        <div className="lg:col-span-5 flex flex-col justify-between bg-[#f8f9fa] border border-neutral-200 p-6 sm:p-8">
          <div className="space-y-6">
            <span className="text-[10px] font-black uppercase tracking-widest text-amber-600 block">
              ESTIMATED MONTHLY INSTALLMENT
            </span>

            {/* Big Monthly Number */}
            <div className="border-b border-neutral-200 pb-6">
              <div className="flex items-baseline gap-1">
                <span className="text-4xl sm:text-5xl font-black tracking-tight text-neutral-900">
                  ${calculations.monthlyPayment.toLocaleString()}
                </span>
                <span className="text-sm font-bold text-neutral-500 uppercase tracking-wider">
                  / month
                </span>
              </div>
              <p className="text-xs text-neutral-500 mt-2 font-medium">
                Estimated for {termMonths} monthly payments with ${calculations.downPayment.toLocaleString()} down.
              </p>
            </div>

            {/* Breakdown List */}
            <div className="space-y-3 text-xs">
              <div className="flex justify-between py-1 border-b border-neutral-200/70">
                <span className="text-neutral-500">Equipment Purchase Price:</span>
                <span className="font-bold text-neutral-900">${price.toLocaleString()}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-neutral-200/70">
                <span className="text-neutral-500">Down Payment ({downPercent}%):</span>
                <span className="font-bold text-neutral-900">-${calculations.downPayment.toLocaleString()}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-neutral-200/70">
                <span className="text-neutral-500">Net Loan Principal:</span>
                <span className="font-bold text-neutral-900">${calculations.principal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-neutral-200/70">
                <span className="text-neutral-500">Estimated Total Interest:</span>
                <span className="font-bold text-neutral-900">${calculations.totalInterest.toLocaleString()}</span>
              </div>
            </div>

            {/* Trust Checklist */}
            <div className="space-y-1.5 pt-2">
              <div className="flex items-center gap-2 text-[11px] text-neutral-600">
                <CheckCircle2 className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                <span>Zero pre-payment penalties on equipment loans</span>
              </div>
              <div className="flex items-center gap-2 text-[11px] text-neutral-600">
                <CheckCircle2 className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                <span>Section 179 tax deduction eligible</span>
              </div>
              <div className="flex items-center gap-2 text-[11px] text-neutral-600">
                <CheckCircle2 className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                <span>Fast 2-4 hour commercial credit approval</span>
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <div className="pt-6">
            <button
              type="button"
              onClick={handleApplyClick}
              className="w-full bg-amber-500 hover:bg-amber-400 text-black text-xs font-black uppercase tracking-wider py-4 shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer active:translate-y-0.5"
            >
              <span>APPLY FOR FINANCING PRE-APPROVAL</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <p className="text-[10px] text-center text-neutral-400 mt-2">
              Subject to credit approval. Financing provided through certified MITG capital lenders.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};