import { useState } from 'react';
import { CheckCircle2, Circle, ArrowRight, MapPin, User, Phone, Package, Clock, Calendar, Loader2, Truck } from 'lucide-react';
import type { Order, OrderStatus } from '../types';
import { PaymentFlowDiagram } from './ui';
import { maskPhone } from '../utils';

const STAGE_ORDER: OrderStatus[] = [
  'Confirmed',
  'Advance Secured',
  'Packed',
  'In Transit',
  'Out for Delivery',
  'Delivered',
  'Completed',
];

const STAGE_LABELS: Record<OrderStatus, string> = {
  'Confirmed': 'Order Confirmed',
  'Advance Secured': 'Advance Secured',
  'Packed': 'Packed',
  'In Transit': 'In Transit',
  'Out for Delivery': 'Out for Delivery',
  'Delivered': 'Crop Delivered',
  'Completed': 'Payment Released',
};

const STAGE_DESCS: Record<OrderStatus, string> = {
  'Confirmed': 'Order confirmed by farmer',
  'Advance Secured': '30% advance held in escrow',
  'Packed': 'Crop packed and ready for dispatch',
  'In Transit': 'On the way to buyer',
  'Out for Delivery': 'Delivery agent en route',
  'Delivered': 'Crop delivered to buyer',
  'Completed': 'Payment released to farmer',
};

export default function OrderTracking({ order, role }: { order: Order; role: 'farmer' | 'buyer' }) {
  const currentIdx = STAGE_ORDER.indexOf(order.status);
  const progressPct = currentIdx < 0 ? 0 : Math.round((currentIdx / (STAGE_ORDER.length - 1)) * 100);
  const [updating, setUpdating] = useState(false);

  const nextStage: OrderStatus | null =
    currentIdx >= 0 && currentIdx < STAGE_ORDER.length - 1
      ? STAGE_ORDER[currentIdx + 1]
      : null;

  const nextStageLabel = nextStage ? STAGE_LABELS[nextStage] : null;

  const handleAdvanceStatus = () => {
    if (!nextStage) return;
    setUpdating(true);
    setTimeout(() => {
      setUpdating(false);
    }, 1000);
  };

  const farmerCanAdvance =
    role === 'farmer' &&
    nextStage &&
    nextStage !== 'Completed' &&
    order.status !== 'Delivered' &&
    !updating;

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

        {/* Estimated delivery + order date */}
        <div className="grid grid-cols-2 gap-3 mt-3">
          <div className="rounded-xl border border-stone-200 p-3 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-stone-400 flex-shrink-0" />
            <div>
              <p className="text-xs text-stone-500">Order Date</p>
              <p className="font-semibold text-stone-800 text-sm">{order.createdAt}</p>
            </div>
          </div>
          <div className="rounded-xl border border-brand-200 bg-brand-50 p-3 flex items-center gap-2">
            <Clock className="w-4 h-4 text-brand-600 flex-shrink-0" />
            <div>
              <p className="text-xs text-stone-500">Estimated Delivery</p>
              <p className="font-semibold text-brand-700 text-sm">{order.estimatedDelivery}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-2">
          <p className="text-sm font-semibold text-stone-700">Order Progress</p>
          <p className="text-sm font-bold text-brand-600">{progressPct}%</p>
        </div>
        <div className="w-full h-2.5 rounded-full bg-stone-200 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-brand-500 to-brand-600 transition-all duration-700"
            style={{ width: `${progressPct}%` }}
          />
        </div>
        <p className="text-xs text-stone-400 mt-2">
          {order.status === 'Completed'
            ? 'Order completed — payment released to farmer'
            : nextStageLabel
              ? `In progress → ${nextStageLabel}`
              : 'In progress'}
        </p>
      </div>

      {/* Timeline */}
      <div className="card p-6">
        <h3 className="font-bold text-stone-900 mb-5">Order Timeline</h3>
        <div className="space-y-0">
          {STAGE_ORDER.map((stageKey, i) => {
            const done = i < currentIdx;
            const current = i === currentIdx;
            const upcoming = i > currentIdx;
            return (
              <div key={stageKey} className="flex gap-4">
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
                  {i < STAGE_ORDER.length - 1 && (
                    <div className={`w-0.5 h-12 ${done ? 'bg-brand-500' : 'bg-stone-200'}`} />
                  )}
                </div>
                <div className="pt-1.5 pb-3">
                  <p className={`font-semibold text-sm ${upcoming ? 'text-stone-400' : 'text-stone-800'}`}>
                    {STAGE_LABELS[stageKey]}
                  </p>
                  <p className={`text-xs mt-0.5 ${upcoming ? 'text-stone-300' : 'text-stone-500'}`}>
                    {STAGE_DESCS[stageKey]}
                  </p>
                  {current && (
                    <p className="text-xs text-brand-600 mt-1 font-medium">In progress</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Farmer advance status button */}
        {farmerCanAdvance && (
          <div className="mt-5 pt-4 border-t border-stone-100">
            <button
              onClick={handleAdvanceStatus}
              disabled={updating}
              className="btn-primary w-full"
            >
              {updating ? (
                <><Loader2 className="w-5 h-5 animate-spin" /> Updating...</>
              ) : (
                <><Truck className="w-5 h-5" /> Mark as {nextStageLabel}</>
              )}
            </button>
          </div>
        )}

        {order.status === 'Delivered' && role === 'buyer' && (
          <div className="mt-5 pt-4 border-t border-stone-100">
            <div className="rounded-xl bg-brand-50 border border-brand-200 p-4 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-brand-600" />
              <p className="text-sm font-semibold text-brand-700">Delivery Confirmed</p>
            </div>
          </div>
        )}

        {order.status === 'Completed' && (
          <div className="mt-5 pt-4 border-t border-stone-100">
            <div className="rounded-xl bg-brand-50 border border-brand-200 p-4 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-brand-600" />
              <p className="text-sm font-semibold text-brand-700">Order Completed — Payment Released to Farmer</p>
            </div>
          </div>
        )}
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
