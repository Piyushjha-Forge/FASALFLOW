import { CheckCircle2, Circle, ArrowRight, MapPin, User, Phone, Package } from 'lucide-react';
import type { Order } from '../types';
import { PaymentFlowDiagram } from './ui';
import { maskPhone } from '../utils';

const STAGES = [
  { key: 'Confirmed', label: 'Order Confirmed' },
  { key: 'Advance Secured', label: 'Advance Secured' },
  { key: 'Pickup Scheduled', label: 'Pickup Scheduled' },
  { key: 'Delivered', label: 'Crop Delivered' },
  { key: 'Completed', label: 'Remaining Payment Released' },
];

export default function OrderTracking({ order, role }: { order: Order; role: 'farmer' | 'buyer' }) {
  const currentIdx = STAGES.findIndex((s) => s.key === order.status);

  return (
    <div className="space-y-6">
      {/* Order summary */}
      <div className="card p-5">
        <div className="flex items-center gap-4">
          <img src={order.image} alt={order.crop} className="w-16 h-16 rounded-xl object-cover" />
          <div className="flex-1">
            <p className="font-bold text-stone-900 text-lg">{order.crop}</p>
            <p className="text-sm text-stone-500">Order #{order.id.toUpperCase()}</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-extrabold text-stone-900">₹{order.totalAmount.toLocaleString('en-IN')}</p>
            <p className="text-xs text-stone-400">{order.quantityKg} kg × ₹{order.pricePerKg}/kg</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 mt-5">
          <div className="rounded-xl bg-stone-50 p-3 text-center">
            <p className="text-xs text-stone-500">Advance ({order.advancePercent}%)</p>
            <p className="font-bold text-stone-800 mt-0.5">₹{order.advanceAmount.toLocaleString('en-IN')}</p>
          </div>
          <div className="rounded-xl bg-stone-50 p-3 text-center">
            <p className="text-xs text-stone-500">Remaining</p>
            <p className="font-bold text-stone-800 mt-0.5">₹{order.remainingAmount.toLocaleString('en-IN')}</p>
          </div>
          <div className="rounded-xl bg-brand-50 p-3 text-center">
            <p className="text-xs text-stone-500">Status</p>
            <p className="font-bold text-brand-700 mt-0.5 text-sm">{order.status}</p>
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="card p-6">
        <h3 className="font-bold text-stone-900 mb-5">Order Timeline</h3>
        <div className="space-y-0">
          {STAGES.map((stage, i) => {
            const done = i < currentIdx;
            const current = i === currentIdx;
            const upcoming = i > currentIdx;
            return (
              <div key={stage.key} className="flex gap-4">
                <div className="flex flex-col items-center">
                  {done ? (
                    <div className="w-9 h-9 rounded-full bg-brand-600 text-white flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                  ) : current ? (
                    <div className="w-9 h-9 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center flex-shrink-0 ring-4 ring-brand-50">
                      <ArrowRight className="w-5 h-5" />
                    </div>
                  ) : (
                    <div className="w-9 h-9 rounded-full bg-stone-100 text-stone-400 flex items-center justify-center flex-shrink-0">
                      <Circle className="w-5 h-5" />
                    </div>
                  )}
                  {i < STAGES.length - 1 && (
                    <div className={`w-0.5 h-10 ${done ? 'bg-brand-500' : 'bg-stone-200'}`} />
                  )}
                </div>
                <div className="pt-1.5">
                  <p className={`font-semibold text-sm ${upcoming ? 'text-stone-400' : 'text-stone-800'}`}>
                    {stage.label}
                  </p>
                  {current && (
                    <p className="text-xs text-brand-600 mt-0.5">In progress</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Payment flow diagram */}
      <PaymentFlowDiagram />

      {/* Parties */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="card p-5">
          <p className="text-xs font-semibold text-stone-400 uppercase tracking-wide mb-3">
            {role === 'farmer' ? 'Buyer Details' : 'Farmer Details'}
          </p>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center">
              <User className="w-5 h-5" />
            </div>
            <div>
              <p className="font-semibold text-stone-800">
                {role === 'farmer' ? order.buyerName : order.farmerName}
              </p>
              <p className="text-sm text-stone-500 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" /> {role === 'farmer' ? order.buyerLocation : order.farmerLocation}
              </p>
            </div>
          </div>
        </div>

        <div className="card p-5">
          <p className="text-xs font-semibold text-stone-400 uppercase tracking-wide mb-3">Delivery Info</p>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
              <Package className="w-5 h-5" />
            </div>
            <div>
              <p className="font-semibold text-stone-800">{order.quantityKg} kg {order.crop}</p>
              <p className="text-sm text-stone-500 flex items-center gap-1">
                <Phone className="w-3.5 h-3.5" /> Contact: {maskPhone('+91 98765 43210')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
