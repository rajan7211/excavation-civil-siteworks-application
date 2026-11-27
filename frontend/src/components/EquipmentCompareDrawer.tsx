import type { FC } from 'react';
import { useState } from 'react';
import { X, Layers, Check } from 'lucide-react';
import type { Equipment } from '../types';

interface EquipmentCompareDrawerProps {
  selectedEquipment: Equipment[];
  onRemove: (id: string) => void;
  onClear: () => void;
  onRequestQuote: (name: string) => void;
}

export const EquipmentCompareDrawer: FC<EquipmentCompareDrawerProps> = ({
  selectedEquipment,
  onRemove,
  onClear,
  onRequestQuote,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  if (selectedEquipment.length === 0) return null;

  return (
    <>
      {/* Floating Bottom Compare Bar */}
      <aside aria-label="Machine Comparison Tray" className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:w-auto z-40 bg-[#0c121e] text-white p-3 sm:p-4 border-2 border-amber-500 shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-3 animate-slideUp">
        <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-start">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 bg-amber-500 text-black flex items-center justify-center font-black text-xs">
              {selectedEquipment.length}
            </span>
            <span className="text-xs font-black uppercase tracking-wider text-neutral-200">
              Machines to Compare (Max 3)
            </span>
          </div>

          <button
            type="button"
            onClick={onClear}
            className="text-[11px] text-neutral-400 hover:text-amber-400 underline uppercase tracking-wider cursor-pointer"
          >
            Clear All
          </button>
        </div>

        {/* Thumbnail chips */}
        <div className="flex items-center gap-2 overflow-x-auto max-w-full">
          {selectedEquipment.map((eq) => (
            <div
              key={eq.id}
              className="flex items-center gap-1.5 bg-[#162030] border border-neutral-700 px-2 py-1 text-xs shrink-0"
            >
              <img
                src={eq.image || '/images/mitg/cat-336-excavator.jpg'}
                alt={eq.name}
                className="w-6 h-6 object-cover"
              />
              <span className="text-[11px] font-bold text-neutral-200 max-w-[120px] truncate">
                {eq.name.split(' ').slice(0, 3).join(' ')}
              </span>
              <button
                type="button"
                onClick={() => onRemove(eq.id)}
                className="text-neutral-400 hover:text-white ml-1 p-0.5 cursor-pointer"
                title="Remove machine"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>

        {/* Action Button */}
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="w-full sm:w-auto bg-amber-500 hover:bg-amber-400 text-black text-xs font-black uppercase tracking-wider px-5 py-2.5 transition-all shadow cursor-pointer flex items-center justify-center gap-1.5 active:translate-y-0.5"
        >
          <Layers className="w-3.5 h-3.5" />
          <span>COMPARE NOW</span>
        </button>
      </aside>

      {/* Comparison Full Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-fadeIn">
          <div
            className="bg-white text-neutral-900 w-full max-w-5xl max-h-[90vh] overflow-y-auto shadow-2xl border border-neutral-300 flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="bg-[#0c121e] text-white p-4 sm:p-6 flex items-center justify-between border-b-2 border-amber-500">
              <div>
                <span className="text-amber-500 text-[10px] font-black uppercase tracking-widest block mb-1">
                  FLEET SPECIFICATION ANALYSIS
                </span>
                <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white">
                  Side-by-Side Equipment Comparison
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="text-neutral-400 hover:text-white p-2 hover:bg-neutral-800 transition-colors cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Comparison Matrix Table */}
            <div className="p-4 sm:p-6 overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr>
                    <th className="p-3 bg-neutral-100 border border-neutral-200 text-[11px] font-black uppercase tracking-wider text-neutral-500 w-1/4">
                      Specification
                    </th>
                    {selectedEquipment.map((eq) => (
                      <th
                        key={eq.id}
                        className="p-3 bg-white border border-neutral-200 w-1/4 text-center align-top space-y-2"
                      >
                        <div className="relative aspect-[4/3] bg-neutral-900 overflow-hidden mb-2">
                          <img
                            src={eq.image || '/images/mitg/cat-336-excavator.jpg'}
                            alt={eq.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <h4 className="font-black uppercase tracking-tight text-neutral-900 text-xs sm:text-sm">
                          {eq.name}
                        </h4>
                        <span className="inline-block bg-[#162030] text-amber-400 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                          {eq.category}
                        </span>
                        <div className="pt-2">
                          <button
                            type="button"
                            onClick={() => {
                              setIsOpen(false);
                              onRequestQuote(eq.name);
                            }}
                            className="w-full bg-amber-500 hover:bg-amber-400 text-black text-[11px] font-black uppercase tracking-wider py-2 px-3 transition-colors cursor-pointer"
                          >
                            REQUEST QUOTE
                          </button>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200">
                  <tr>
                    <td className="p-3 font-bold text-neutral-600 bg-neutral-50 border border-neutral-200">
                      Operating Hours
                    </td>
                    {selectedEquipment.map((eq) => (
                      <td key={eq.id} className="p-3 text-center font-black text-neutral-900 border border-neutral-200">
                        {eq.specifications?.Hours || 'N/A'}
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className="p-3 font-bold text-neutral-600 bg-neutral-50 border border-neutral-200">
                      Model Year
                    </td>
                    {selectedEquipment.map((eq) => (
                      <td key={eq.id} className="p-3 text-center font-bold text-neutral-800 border border-neutral-200">
                        {eq.specifications?.Year || eq.name.match(/\b(20\d\d)\b/)?.[0] || '2021'}
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className="p-3 font-bold text-neutral-600 bg-neutral-50 border border-neutral-200">
                      Engine Output (Power)
                    </td>
                    {selectedEquipment.map((eq) => (
                      <td key={eq.id} className="p-3 text-center font-bold text-neutral-800 border border-neutral-200">
                        {eq.specifications?.EnginePower || eq.specifications?.EngineOutput || 'High Capacity Diesel'}
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className="p-3 font-bold text-neutral-600 bg-neutral-50 border border-neutral-200">
                      Operating Weight / Capacity
                    </td>
                    {selectedEquipment.map((eq) => (
                      <td key={eq.id} className="p-3 text-center font-bold text-neutral-800 border border-neutral-200">
                        {eq.specifications?.OperatingWeight ||
                          eq.specifications?.PayloadCapacity ||
                          eq.specifications?.MaxLiftCapacity ||
                          'Commercial Spec'}
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className="p-3 font-bold text-neutral-600 bg-neutral-50 border border-neutral-200">
                      Availability &amp; Location
                    </td>
                    {selectedEquipment.map((eq) => (
                      <td key={eq.id} className="p-3 text-center text-emerald-700 font-bold border border-neutral-200">
                        <span className="inline-flex items-center gap-1">
                          <Check className="w-3.5 h-3.5" />
                          Ready to Ship (Medley, FL)
                        </span>
                      </td>
                    ))}
                  </tr>

                  <tr>
                    <td className="p-3 font-bold text-neutral-600 bg-neutral-50 border border-neutral-200">
                      Inspection Verified
                    </td>
                    {selectedEquipment.map((eq) => (
                      <td key={eq.id} className="p-3 text-center text-neutral-800 border border-neutral-200">
                        50-Point Certified Pass
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Footer */}
            <div className="bg-neutral-100 p-4 border-t border-neutral-200 flex justify-end">
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="px-6 py-2.5 bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                Close Comparison
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
