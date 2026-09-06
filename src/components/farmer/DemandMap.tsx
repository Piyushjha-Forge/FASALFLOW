import { MapPin, TrendingUp } from 'lucide-react';
import { useApp } from '../../store';
import { DEMAND_POINTS } from '../../data';
import { DemandBadge, SectionHeader } from '../ui';
import type { DemandLevel } from '../../types';

const DEMAND_COLORS: Record<DemandLevel, string> = {
  HIGH: 'bg-red-500',
  MEDIUM: 'bg-amber-500',
  LOW: 'bg-stone-400',
};

const LOCATIONS = [
  { name: 'Delhi', x: 55, y: 30 },
  { name: 'Gurugram', x: 52, y: 38 },
  { name: 'Jaipur', x: 38, y: 42 },
  { name: 'Agra', x: 48, y: 48 },
];

export default function DemandMap() {
  const { navigate } = useApp();

  return (
    <div className="space-y-6 pb-4">
      <div>
        <h1 className="text-2xl font-extrabold text-stone-900">Where is your crop in demand?</h1>
        <p className="text-stone-500 mt-1">Find where your crop is in demand.</p>
      </div>

      {/* Simulated map */}
      <div className="card p-6">
        <div className="relative w-full aspect-[4/3] bg-gradient-to-br from-brand-50 via-brand-50/50 to-blue-50 rounded-xl overflow-hidden border border-stone-200">
          {/* Grid lines for map feel */}
          <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#16a34a" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>

          {/* Location pins */}
          {LOCATIONS.map((loc) => {
            const demands = DEMAND_POINTS.filter((d) => d.location === loc.name);
            const topDemand = demands.sort((a, b) => {
              const order = { HIGH: 0, MEDIUM: 1, LOW: 2 };
              return order[a.demand] - order[b.demand];
            })[0];
            const color = topDemand ? DEMAND_COLORS[topDemand.demand] : 'bg-stone-400';

            return (
              <div
                key={loc.name}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${loc.x}%`, top: `${loc.y}%` }}
              >
                <div className="flex flex-col items-center gap-1">
                  <div className={`relative w-8 h-8 rounded-full ${color} flex items-center justify-center shadow-lg ring-4 ring-white`}>
                    <MapPin className="w-4 h-4 text-white" />
                    {topDemand?.demand === 'HIGH' && (
                      <span className="absolute inset-0 rounded-full bg-red-400 animate-ping opacity-40" />
                    )}
                  </div>
                  <span className="text-xs font-semibold text-stone-700 bg-white/80 px-1.5 py-0.5 rounded">
                    {loc.name}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
        <p className="text-xs text-stone-400 mt-3 text-center">Simulated demand map — mock data for prototype demo</p>
      </div>

      {/* Demand by location */}
      <div className="card p-5">
        <SectionHeader title="Demand by Location" subtitle="Crop-wise demand across nearby markets" />
        <div className="space-y-4">
          {LOCATIONS.map((loc) => {
            const demands = DEMAND_POINTS.filter((d) => d.location === loc.name);
            return (
              <div key={loc.name}>
                <p className="font-semibold text-stone-800 mb-2 flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-stone-400" /> {loc.name}
                </p>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2 ml-6">
                  {demands.map((d, i) => (
                    <div key={i} className="flex items-center justify-between rounded-lg border border-stone-200 px-3 py-2">
                      <span className="text-sm text-stone-600">{d.crop}</span>
                      <DemandBadge level={d.demand} />
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="card bg-gradient-to-r from-brand-600 to-brand-700 text-white p-5 flex items-center gap-4">
        <TrendingUp className="w-8 h-8 flex-shrink-0" />
        <div className="flex-1">
          <p className="font-bold">Delhi & Gurugram show HIGH demand for Tomato</p>
          <p className="text-sm text-brand-100 mt-0.5">Consider listing your Tomato crop now for best prices.</p>
        </div>
        <button onClick={() => navigate('list-crop')} className="btn bg-white text-brand-700 hover:bg-brand-50 px-4 py-2 text-sm">
          List Crop
        </button>
      </div>
    </div>
  );
}
