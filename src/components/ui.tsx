import { useState, type ReactNode } from 'react';
import { Info, X, ShieldCheck, ArrowDown, IndianRupee } from 'lucide-react';
import type { DemandLevel, Grade, Listing } from '../types';
import { CROP_SUGGESTED_PRICES, MARKET_PRICES, DEMAND_POINTS } from '../data';

export function DemandBadge({ level }: { level: DemandLevel }) {
  const styles: Record<DemandLevel, string> = {
    HIGH: 'bg-red-100 text-red-700',
    MEDIUM: 'bg-amber-100 text-amber-700',
    LOW: 'bg-stone-100 text-stone-600',
  };
  return <span className={`badge ${styles[level]}`}>{level}</span>;
}

export function GradeBadge({ grade }: { grade: Grade }) {
  const styles: Record<Grade, string> = {
    A: 'bg-brand-100 text-brand-700',
    B: 'bg-blue-100 text-blue-700',
    C: 'bg-stone-100 text-stone-600',
  };
  return <span className={`badge ${styles[grade]}`}>Grade {grade}</span>;
}

export function StatCard({
  icon,
  label,
  value,
  sublabel,
  accent = 'brand',
}: {
  icon: ReactNode;
  label: string;
  value: string;
  sublabel?: string;
  accent?: 'brand' | 'blue' | 'amber' | 'red';
}) {
  const accents: Record<string, string> = {
    brand: 'bg-brand-50 text-brand-600',
    blue: 'bg-blue-50 text-blue-600',
    amber: 'bg-amber-50 text-amber-600',
    red: 'bg-red-50 text-red-600',
  };
  return (
    <div className="card p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-stone-500 font-medium">{label}</p>
          <p className="text-2xl font-bold text-stone-900 mt-1">{value}</p>
          {sublabel && <p className="text-xs text-stone-400 mt-1">{sublabel}</p>}
        </div>
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${accents[accent]}`}>
          {icon}
        </div>
      </div>
    </div>
  );
}

export function SectionHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-5">
      <h2 className="text-xl font-bold text-stone-900">{title}</h2>
      {subtitle && <p className="text-sm text-stone-500 mt-1">{subtitle}</p>}
    </div>
  );
}

export function ProgressBar({ value, max = 100 }: { value: number; max?: number }) {
  const pct = Math.min(100, (value / max) * 100);
  const color = pct >= 85 ? 'bg-brand-500' : pct >= 70 ? 'bg-blue-500' : 'bg-amber-500';
  return (
    <div className="w-full h-2 rounded-full bg-stone-200 overflow-hidden">
      <div className={`h-full rounded-full ${color} transition-all duration-500`} style={{ width: `${pct}%` }} />
    </div>
  );
}

export function Modal({ children, onClose }: { children: ReactNode; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto animate-fade-in" onClick={(e) => e.stopPropagation()}>
        {children}
      </div>
    </div>
  );
}

export function RecommendedPriceRange({ crop, className }: { crop: string; className?: string }) {
  const range = CROP_SUGGESTED_PRICES[crop];
  if (!range) return null;
  return (
    <span className={`text-xs text-stone-500 ${className ?? ''}`}>
      AI Range: ₹{range.low}–₹{range.high}/kg
    </span>
  );
}

export function WhyThisPriceButton({ listing }: { listing: Listing }) {
  const [open, setOpen] = useState(false);
  const range = CROP_SUGGESTED_PRICES[listing.crop];
  const marketPrice = MARKET_PRICES.find((mp) => mp.crop === listing.crop);
  const localDemand = DEMAND_POINTS.find((d) => d.location === listing.location && d.crop === listing.crop);

  return (
    <>
      <button
        onClick={(e) => { e.stopPropagation(); setOpen(true); }}
        className="inline-flex items-center gap-1 text-xs font-medium text-brand-600 hover:text-brand-700 transition-colors"
      >
        <Info className="w-3.5 h-3.5" /> Why this price?
      </button>
      {open && (
        <Modal onClose={() => setOpen(false)}>
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-stone-900 text-lg">Why this price?</h3>
              <button onClick={() => setOpen(false)} className="p-1 text-stone-400 hover:text-stone-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm text-stone-500 mb-4">
              Price for <span className="font-semibold text-stone-700">{listing.crop}</span> from <span className="font-semibold text-stone-700">{listing.farmerName}</span>
            </p>
            <div className="space-y-3">
              <div className="rounded-xl border border-stone-200 p-3">
                <p className="text-xs text-stone-500 font-medium">Crop Quality</p>
                <p className="font-semibold text-stone-800 mt-0.5">Grade {listing.grade} · {listing.qualityScore}/100 · {listing.freshness} freshness</p>
              </div>
              <div className="rounded-xl border border-stone-200 p-3">
                <p className="text-xs text-stone-500 font-medium">Current Market Rate (Mandi)</p>
                <p className="font-semibold text-stone-800 mt-0.5">₹{marketPrice?.pricePerKg ?? '—'}/kg {marketPrice && marketPrice.change >= 0 ? '(trending up)' : '(trending down)'}</p>
              </div>
              <div className="rounded-xl border border-stone-200 p-3">
                <p className="text-xs text-stone-500 font-medium">Local Demand in {listing.location}</p>
                <p className="font-semibold text-stone-800 mt-0.5">{localDemand?.demand ?? 'MEDIUM'} demand</p>
              </div>
              <div className="rounded-xl border border-stone-200 p-3">
                <p className="text-xs text-stone-500 font-medium">Location Factor</p>
                <p className="font-semibold text-stone-800 mt-0.5">{listing.location} — {localDemand?.demand === 'HIGH' ? 'High buyer activity' : 'Moderate buyer activity'}</p>
              </div>
            </div>
            <div className="rounded-xl bg-brand-50 border border-brand-200 p-3 mt-4">
              <p className="text-sm font-semibold text-brand-700">AI Recommended Range: ₹{range?.low}–₹{range?.high}/kg</p>
              <p className="text-xs text-stone-500 mt-1">Farmer price: ₹{listing.askingPrice}/kg is within the recommended range.</p>
            </div>
            <p className="text-xs text-stone-400 mt-4 text-center">Demo data — not a real-time prediction.</p>
          </div>
        </Modal>
      )}
    </>
  );
}

export function PaymentFlowDiagram() {
  const steps = [
    { label: 'Buyer', sub: 'Places order', color: 'bg-blue-100 text-blue-700' },
    { label: 'Advance Secured', sub: '30% held in escrow', color: 'bg-brand-100 text-brand-700' },
    { label: 'Farmer Notified', sub: 'Order confirmed', color: 'bg-brand-100 text-brand-700' },
    { label: 'Order Delivered', sub: 'Crop reaches buyer', color: 'bg-amber-100 text-amber-700' },
    { label: 'Remaining Released', sub: '70% to farmer', color: 'bg-brand-100 text-brand-700' },
  ];
  return (
    <div className="rounded-xl border border-brand-200 bg-brand-50 p-5">
      <div className="flex items-center gap-2 mb-4">
        <ShieldCheck className="w-5 h-5 text-brand-600" />
        <p className="font-bold text-brand-700">Secure Payment Simulation</p>
      </div>
      <div className="flex flex-col items-center gap-0">
        {steps.map((step, i) => (
          <div key={i} className="flex flex-col items-center">
            <div className={`rounded-xl px-4 py-2.5 text-center min-w-[180px] ${step.color}`}>
              <p className="font-semibold text-sm">{step.label}</p>
              <p className="text-xs opacity-80 mt-0.5">{step.sub}</p>
            </div>
            {i < steps.length - 1 && (
              <ArrowDown className="w-5 h-5 text-stone-400 my-1" />
            )}
          </div>
        ))}
      </div>
      <p className="text-xs text-stone-400 mt-4 text-center">Prototype only — no real financial transaction.</p>
    </div>
  );
}

export function DirectFromFarmerBadge() {
  return (
    <span className="badge bg-brand-600 text-white gap-1">
      <IndianRupee className="w-3 h-3" /> Direct from Farmer
    </span>
  );
}
