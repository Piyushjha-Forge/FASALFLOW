import { useState } from 'react';
import {
  Truck,
  MapPin,
  Package,
  Clock,
  IndianRupee,
  Route,
  CheckCircle2,
  Loader2,
  ArrowRight,
  Navigation,
  Circle,
} from 'lucide-react';
import { useApp } from '../../store';
import { useI18n } from '../../i18n';
import type { Delivery, DeliveryStatus } from '../../types';

const DELIVERY_STAGES: DeliveryStatus[] = [
  'Packed',
  'In Transit',
  'Out for Delivery',
  'Delivered',
  'Completed',
];

const STATUS_COLORS: Record<string, string> = {
  'Packed': 'bg-blue-100 text-blue-700',
  'In Transit': 'bg-amber-100 text-amber-700',
  'Out for Delivery': 'bg-purple-100 text-purple-700',
  'Delivered': 'bg-brand-100 text-brand-700',
  'Completed': 'bg-green-100 text-green-700',
};

export default function Logistics() {
  const { deliveries, orders, updateDelivery, updateOrder, role } = useApp();
  const { t } = useI18n();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [updating, setUpdating] = useState(false);

  const activeDeliveries = deliveries.filter((d) => d.status !== 'Completed');
  const pastDeliveries = deliveries.filter((d) => d.status === 'Completed');

  const selectedDelivery = deliveries.find((d) => d.id === selectedId);

  const handleAdvanceStatus = (delivery: Delivery) => {
    const currentIdx = DELIVERY_STAGES.indexOf(delivery.status);
    if (currentIdx < 0 || currentIdx >= DELIVERY_STAGES.length - 1) return;
    const nextStatus = DELIVERY_STAGES[currentIdx + 1];
    setUpdating(true);
    setTimeout(() => {
      updateDelivery(delivery.id, { status: nextStatus });
      const linkedOrder = orders.find((o) => o.id === delivery.orderId);
      if (linkedOrder) {
        const orderStatusMap: Record<string, string> = {
          'In Transit': 'In Transit',
          'Out for Delivery': 'Out for Delivery',
          'Delivered': 'Delivered',
          'Completed': 'Completed',
        };
        const newOrderStatus = orderStatusMap[nextStatus];
        if (newOrderStatus) updateOrder(linkedOrder.id, { status: newOrderStatus as never });
      }
      setUpdating(false);
    }, 1200);
  };

  if (selectedDelivery) {
    const currentIdx = DELIVERY_STAGES.indexOf(selectedDelivery.status);
    const nextStage = currentIdx >= 0 && currentIdx < DELIVERY_STAGES.length - 1 ? DELIVERY_STAGES[currentIdx + 1] : null;
    const canAdvance = nextStage && selectedDelivery.status !== 'Delivered' && selectedDelivery.status !== 'Completed';
    const linkedOrder = orders.find((o) => o.id === selectedDelivery.orderId);
    const progressPct = currentIdx < 0 ? 0 : Math.round((currentIdx / (DELIVERY_STAGES.length - 1)) * 100);

    return (
      <div className="space-y-6 pb-4 max-w-3xl mx-auto">
        <button onClick={() => setSelectedId(null)} className="btn-outline text-sm">
          <ArrowRight className="w-4 h-4 rotate-180" /> Back to Logistics
        </button>

        {/* Delivery summary */}
        <div className="card p-5">
          <div className="flex items-center gap-4">
            <img src={selectedDelivery.image} alt={selectedDelivery.crop} className="w-16 h-16 rounded-xl object-cover" />
            <div className="flex-1">
              <p className="font-bold text-stone-900 text-lg">{selectedDelivery.crop}</p>
              <p className="text-sm text-stone-500">Order #{selectedDelivery.orderId.toUpperCase()}</p>
            </div>
            <div className="text-right">
              <span className={`badge ${STATUS_COLORS[selectedDelivery.status] ?? 'bg-stone-100 text-stone-600'}`}>
                {selectedDelivery.status}
              </span>
            </div>
          </div>

          {/* Route info */}
          <div className="grid grid-cols-2 gap-3 mt-5">
            <div className="rounded-xl border border-stone-200 p-3">
              <p className="text-xs text-stone-500 flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {t('logistics.pickup')}</p>
              <p className="font-semibold text-stone-800 mt-1">{selectedDelivery.pickupLocation}</p>
            </div>
            <div className="rounded-xl border border-brand-200 bg-brand-50 p-3">
              <p className="text-xs text-stone-500 flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {t('logistics.delivery')}</p>
              <p className="font-semibold text-brand-700 mt-1">{selectedDelivery.deliveryLocation}</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 mt-3">
            <div className="rounded-xl bg-stone-50 p-3 text-center">
              <p className="text-xs text-stone-500 flex items-center justify-center gap-1"><Navigation className="w-3.5 h-3.5" /> {t('logistics.distance')}</p>
              <p className="font-bold text-stone-800 mt-1">{selectedDelivery.distanceKm} km</p>
            </div>
            <div className="rounded-xl bg-stone-50 p-3 text-center">
              <p className="text-xs text-stone-500 flex items-center justify-center gap-1"><Clock className="w-3.5 h-3.5" /> {t('logistics.estTime')}</p>
              <p className="font-bold text-stone-800 mt-1">{selectedDelivery.estimatedHours} hr</p>
            </div>
            <div className="rounded-xl bg-stone-50 p-3 text-center">
              <p className="text-xs text-stone-500 flex items-center justify-center gap-1"><Truck className="w-3.5 h-3.5" /> {t('logistics.transportType')}</p>
              <p className="font-bold text-stone-800 mt-1">{selectedDelivery.transportType}</p>
            </div>
          </div>

          <div className="rounded-xl bg-brand-50 border border-brand-200 p-3 mt-3 flex items-center justify-between">
            <p className="text-sm font-semibold text-brand-700 flex items-center gap-1.5">
              <IndianRupee className="w-4 h-4" /> {t('logistics.transportCost')}
            </p>
            <p className="font-bold text-stone-900">₹{selectedDelivery.transportCost.toLocaleString('en-IN')}</p>
          </div>
        </div>

        {/* Progress bar */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-semibold text-stone-700">Delivery Progress</p>
            <p className="text-sm font-bold text-brand-600">{progressPct}%</p>
          </div>
          <div className="w-full h-2.5 rounded-full bg-stone-200 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-brand-500 to-brand-600 transition-all duration-700"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Route map */}
        <div className="card p-6">
          <h3 className="font-bold text-stone-900 mb-4 flex items-center gap-2">
            <Route className="w-5 h-5 text-brand-600" /> {t('logistics.recommendedRoute')}
          </h3>
          <div className="flex items-center gap-2 flex-wrap">
            {selectedDelivery.route.map((stop, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="flex flex-col items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold ${
                    i === 0 ? 'bg-brand-600 text-white' : i === selectedDelivery.route.length - 1 ? 'bg-brand-600 text-white' : 'bg-stone-200 text-stone-600'
                  }`}>
                    {i === 0 ? <Package className="w-5 h-5" /> : i === selectedDelivery.route.length - 1 ? <MapPin className="w-5 h-5" /> : i}
                  </div>
                  <p className="text-xs font-medium text-stone-600 mt-1">{stop}</p>
                </div>
                {i < selectedDelivery.route.length - 1 && (
                  <div className="flex items-center pb-4">
                    <ArrowRight className="w-5 h-5 text-stone-300" />
                  </div>
                )}
              </div>
            ))}
          </div>
          <p className="text-xs text-stone-400 mt-4">{t('logistics.demoRoute')}</p>
        </div>

        {/* Delivery timeline */}
        <div className="card p-6">
          <h3 className="font-bold text-stone-900 mb-5">Delivery Timeline</h3>
          <div className="space-y-0">
            {DELIVERY_STAGES.map((stageKey, i) => {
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
                        <Truck className="w-5 h-5" />
                      </div>
                    ) : (
                      <div className="w-9 h-9 rounded-full bg-stone-100 text-stone-400 flex items-center justify-center flex-shrink-0">
                        <Circle className="w-5 h-5" />
                      </div>
                    )}
                    {i < DELIVERY_STAGES.length - 1 && (
                      <div className={`w-0.5 h-10 ${done ? 'bg-brand-500' : 'bg-stone-200'}`} />
                    )}
                  </div>
                  <div className="pt-1.5 pb-3">
                    <p className={`font-semibold text-sm ${upcoming ? 'text-stone-400' : 'text-stone-800'}`}>
                      {stageKey}
                    </p>
                    {current && (
                      <p className="text-xs text-brand-600 mt-0.5 font-medium">In progress</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Advance status button */}
          {canAdvance && role === 'farmer' && (
            <div className="mt-5 pt-4 border-t border-stone-100">
              <button
                onClick={() => handleAdvanceStatus(selectedDelivery)}
                disabled={updating}
                className="btn-primary w-full"
              >
                {updating ? (
                  <><Loader2 className="w-5 h-5 animate-spin" /> Updating status...</>
                ) : (
                  <><Truck className="w-5 h-5" /> Mark as {nextStage}</>
                )}
              </button>
            </div>
          )}

          {selectedDelivery.status === 'Delivered' && (
            <div className="mt-5 pt-4 border-t border-stone-100">
              <div className="rounded-xl bg-brand-50 border border-brand-200 p-4 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-brand-600" />
                <p className="text-sm font-semibold text-brand-700">Crop delivered to buyer</p>
              </div>
            </div>
          )}

          {selectedDelivery.status === 'Completed' && (
            <div className="mt-5 pt-4 border-t border-stone-100">
              <div className="rounded-xl bg-green-50 border border-green-200 p-4 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                <p className="text-sm font-semibold text-green-700">Delivery completed — payment released</p>
              </div>
            </div>
          )}
        </div>

        {/* Linked order info */}
        {linkedOrder && (
          <div className="card p-5">
            <p className="text-xs font-semibold text-stone-400 uppercase tracking-wide mb-3">Linked Order</p>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold text-stone-800">{linkedOrder.crop} · {linkedOrder.quantityKg} kg</p>
                <p className="text-sm text-stone-500">
                  {role === 'farmer' ? `Buyer: ${linkedOrder.buyerName}` : `Farmer: ${linkedOrder.farmerName}`}
                </p>
              </div>
              <div className="text-right">
                <p className="font-bold text-stone-900">₹{linkedOrder.totalAmount.toLocaleString('en-IN')}</p>
                <p className="text-xs text-stone-400">Order #{linkedOrder.id.toUpperCase()}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-4">
      <div>
        <h1 className="text-2xl font-extrabold text-stone-900">{t('logistics.title')}</h1>
        <p className="text-stone-500 mt-1">{t('logistics.subtitle')}</p>
      </div>

      {/* Active deliveries */}
      <div>
        <h2 className="font-bold text-stone-900 mb-3 flex items-center gap-2">
          <Truck className="w-5 h-5 text-brand-600" /> {t('logistics.active')}
        </h2>
        {activeDeliveries.length === 0 ? (
          <div className="card p-12 flex flex-col items-center gap-3 text-center">
            <Truck className="w-12 h-12 text-stone-300" />
            <p className="text-stone-500">{t('logistics.noDeliveries')}</p>
          </div>
        ) : (
          <div className="space-y-3">
            {activeDeliveries.map((delivery) => {
              const currentIdx = DELIVERY_STAGES.indexOf(delivery.status);
              const progressPct = currentIdx < 0 ? 0 : Math.round((currentIdx / (DELIVERY_STAGES.length - 1)) * 100);
              return (
                <div
                  key={delivery.id}
                  className="card p-4 hover:shadow-md transition-shadow cursor-pointer"
                  onClick={() => setSelectedId(delivery.id)}
                >
                  <div className="flex items-center gap-4">
                    <img src={delivery.image} alt={delivery.crop} className="w-14 h-14 rounded-xl object-cover flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="font-bold text-stone-900">{delivery.crop}</p>
                        <span className={`badge ${STATUS_COLORS[delivery.status] ?? 'bg-stone-100 text-stone-600'}`}>
                          {delivery.status}
                        </span>
                      </div>
                      <p className="text-sm text-stone-500 mt-0.5 flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" /> {delivery.pickupLocation} → {delivery.deliveryLocation}
                      </p>
                      <p className="text-xs text-stone-400 mt-0.5">
                        #{delivery.orderId.toUpperCase()} · {delivery.distanceKm} km · {delivery.transportType}
                      </p>
                      {/* Mini progress bar */}
                      <div className="w-full h-1.5 rounded-full bg-stone-200 overflow-hidden mt-2">
                        <div
                          className="h-full rounded-full bg-brand-500 transition-all duration-500"
                          style={{ width: `${progressPct}%` }}
                        />
                      </div>
                    </div>
                    <ArrowRight className="w-5 h-5 text-stone-400 flex-shrink-0" />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Past deliveries */}
      {pastDeliveries.length > 0 && (
        <div>
          <h2 className="font-bold text-stone-900 mb-3 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-green-600" /> {t('logistics.history')}
          </h2>
          <div className="space-y-3">
            {pastDeliveries.map((delivery) => (
              <div
                key={delivery.id}
                className="card p-4 hover:shadow-md transition-shadow cursor-pointer opacity-75"
                onClick={() => setSelectedId(delivery.id)}
              >
                <div className="flex items-center gap-4">
                  <img src={delivery.image} alt={delivery.crop} className="w-12 h-12 rounded-xl object-cover flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-bold text-stone-900">{delivery.crop}</p>
                      <span className="badge bg-green-100 text-green-700">{delivery.status}</span>
                    </div>
                    <p className="text-sm text-stone-500 mt-0.5">
                      {delivery.pickupLocation} → {delivery.deliveryLocation} · {delivery.distanceKm} km
                    </p>
                  </div>
                  <p className="font-bold text-stone-700 text-sm">₹{delivery.transportCost.toLocaleString('en-IN')}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
