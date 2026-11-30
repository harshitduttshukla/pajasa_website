'use client';

import React from 'react';
import { Filter } from 'lucide-react';

interface PropertyFiltersProps {
  /** "Search by Area" on a city page, "Search by City" elsewhere */
  areaLabel: string;
  allAreasLabel: string;
  areas: string[];
  selectedArea: string;
  setSelectedArea: (area: string) => void;
  types: string[];
  selectedTypes: string[];
  setSelectedTypes: (types: string[]) => void;
  onReset: () => void;
  /** Bulk / team stay callout: link target, or a click handler */
  tariffHref?: string;
  onRequestTariff?: () => void;
}

const sectionLabel = 'block text-xs font-bold uppercase tracking-wider text-slate-500';
const checkbox = 'filter-check';

export function PropertyFilters({
  areaLabel,
  allAreasLabel,
  areas,
  selectedArea,
  setSelectedArea,
  types,
  selectedTypes,
  setSelectedTypes,
  onReset,
  tariffHref,
  onRequestTariff,
}: PropertyFiltersProps) {
  const toggleType = (t: string) =>
    setSelectedTypes(selectedTypes.includes(t) ? selectedTypes.filter((x) => x !== t) : [...selectedTypes, t]);
  const tariffClass =
    'mt-4 block w-full py-2.5 px-4 rounded-xl bg-[#F59A16] hover:bg-[#E08905] text-[#3F3F3F] font-bold text-xs text-center transition-colors cursor-pointer';

  return (
    <aside className="space-y-6">
      <div className="bg-white rounded-2xl border border-[#E8E8E8] p-6 shadow-xs text-[#3F3F3F]">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#F0F0F0]">
          <h2 className="font-bold text-base text-[#1f2937] flex items-center gap-2">
            <Filter className="w-4 h-4 text-[#F59A16]" strokeWidth={2.25} />
            <span>Filter Properties</span>
          </h2>
          <button type="button" onClick={onReset} className="text-xs font-semibold text-[#E08905] hover:text-[#F59A16] cursor-pointer">
            Reset All
          </button>
        </div>

        {/* Area */}
        <div className="mt-5">
          <label htmlFor="areaFilter" className={`${sectionLabel} mb-2`}>{areaLabel}</label>
          <select
            id="areaFilter"
            value={selectedArea}
            onChange={(e) => setSelectedArea(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm font-medium text-[#1f2937] focus:outline-none focus:ring-2 focus:ring-[#F59A16] cursor-pointer"
          >
            <option value="">{allAreasLabel}</option>
            {areas.map((a) => (
              <option key={a} value={a}>{a}</option>
            ))}
          </select>
        </div>

        {/* Apartment type */}
        {types.length > 0 && (
          <fieldset className="mt-6">
            <legend className={`${sectionLabel} mb-3`}>Apartment Type</legend>
            <div className="space-y-2.5 text-sm text-slate-700">
              {types.map((t) => (
                <label key={t} className="flex items-center gap-2.5 cursor-pointer hover:text-[#1f2937]">
                  <input type="checkbox" checked={selectedTypes.includes(t)} onChange={() => toggleType(t)} className={checkbox} />
                  <span>{t}</span>
                </label>
              ))}
            </div>
          </fieldset>
        )}
      </div>

      {/* Bulk / team stay callout */}
      <div className="bg-[#3F3F3F] rounded-2xl p-6 text-white shadow-sm">
        <span className="text-[11px] font-bold uppercase tracking-widest text-[#F59A16] block">Bulk / Team Stay?</span>
        <p className="mt-2 text-sm text-white/80 leading-relaxed">Get special monthly corporate rates with GST invoice.</p>
        {tariffHref ? (
          <a href={tariffHref} className={tariffClass}>Request Corporate Tariff</a>
        ) : (
          <button type="button" onClick={onRequestTariff} className={tariffClass}>Request Corporate Tariff</button>
        )}
      </div>
    </aside>
  );
}
