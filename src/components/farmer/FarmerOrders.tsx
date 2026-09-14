import { useState } from 'react';
import { ClipboardList, IndianRupee, CheckCircle2, Loader2, ArrowRight, Truck } from 'lucide-react';
import { useApp } from '../../store';
import OrderTracking from '../OrderTracking';
import type { Order, OrderStatus } from '../../types';

const STAGE_ORDER: OrderStatus[] = [
  'Confirmed',
  'Advance Secured',
  'Packed',
  'In Transit',
  'Out for Delivery',
  'Delivered',
  'Completed',
];

export default function FarmerOrders() {
  const { orders, selectOrder, selectedOrderId, updateOrder } = useApp();
  const [requestingAdvance, setRequestingAdvance] = useState(false);
  const [advanceDone, setAdvanceDone] = useState<string | null>(null);
  const [updatingStatus, setUpdatingStatus] = useState(false);

  const myOrders = orders.filter((o) => o.farmerName === 'Ramesh Kumar');
  const selectedOrder = myOrders.find((o) => o.id === selectedOrderId);

  const handleRequestAdvance = (order: Order) => {
    setRequestingAdvance(true);
    setTimeout(() => {
      updateOrder(order.id, { advanceRequested: true, status: 'Packed' });
      setAdvanceDone(order.id);
      setRequestingAdvance(false);
    }, 2000);
  };

  const handleAdvanceStatus = (order: Order) => {
    const currentIdx = STAGE_ORDER.indexOf(order.status);
    if (currentIdx < 0 || currentIdx >= STAGE_ORDER.length - 1) return;
    const nextStatus = STAGE_ORDER[currentIdx + 1];
    setUpdatingStatus(true);
    setTimeout(() => {
      updateOrder(order.id, { status: nextStatus });
      setUpdatingStatus(false);
    }, 1200);
  };

  if (selectedOrder) {
    const currentIdx = STAGE_ORDER.indexOf(selectedOrder.status);
    const nextStage = currentIdx >= 0 && currentIdx < STAGE_ORDER.length - 1 ? STAGE_ORDER[currentIdx + 1] : null;
    const farmerCanAdvance =
      nextStage &&
      nextStage !== 'Completed' &&
      selectedOrder.status !== 'Delivered' &&
      selectedOrder.status !== 'Completed';

    return (
      <div className="space-y-6 pb-4 max-w-3xl mx-auto">
        <button onClick={() => selectOrder('')} className="btn-outline text-sm">
          ← Back to Orders
        </button>
        <OrderTracking order={selectedOrder} role="farmer" />

        {/* Advance payment section */}
        {selectedOrder.advancePaid && !selectedOrder.advanceRequested && selectedOrder.status === 'Advance Secured' && (
          <div className="card p-5 border-brand-200">
            <div className="flex items-center gap-2 mb-3">
              <IndianRupee className="w-5 h-5 text-brand-600" />
              <p className="font-bold text-stone-900">Advance Payment Available</p>
            </div>
            <div className="grid grid-cols-3 gap-3 mb-4">
              <div className="rounded-xl bg-stone-50 p-3 text-center">
                <p className="text-xs text-stone-500">Order Value</p>
                <p className="font-bold text-stone-800 mt-0.5">₹{selectedOrder.totalAmount.toLocaleString('en-IN')}</p>
              </div>
              <div className="rounded-xl bg-brand-50 p-3 text-center">
                <p className="text-xs text-stone-500">Advance</p>
                <p className="font-bold text-brand-700 mt-0.5">₹{selectedOrder.advanceAmount.toLocaleString('en-IN')}</p>
              </div>
              <div className="rounded-xl bg-stone-50 p-3 text-center">
                <p className="text-xs text-stone-500">Status</p>
                <p className="font-bold text-brand-600 mt-0.5 text-sm">Secured</p>
              </div>
            </div>
            <button onClick={() => handleRequestAdvance(selectedOrder)} disabled={requestingAdvance} className="btn-primary w-full">
              {requestingAdvance ? (
                <><Loader2 className="w-5 h-5 animate-spin" /> Processing advance...</>
              ) : (
                <>Request Advance & Pack Crop</>
              )}
            </button>
          </div>
        )}

        {advanceDone === selectedOrder.id && (
          <div className="card p-5 border-brand-200 bg-brand-50 animate-fade-in">
            <div className="flex items-center gap-2 text-brand-700 mb-3">
              <CheckCircle2 className="w-5 h-5" />
              <p className="font-bold">Advance Request Submitted</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-stone-700 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-600" /> Advance Request Submitted
              </p>
              <p className="text-sm text-stone-700 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-600" /> ₹{selectedOrder.advanceAmount.toLocaleString('en-IN')} Advance Released
              </p>
              <p className="text-sm text-stone-700 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-600" /> Crop marked as Packed
              </p>
            </div>
            <p className="text-xs text-stone-400 mt-3">Prototype Payment Simulation — No real financial transactions</p>
          </div>
        )}

        {/* Farmer status advance button */}
        {farmerCanAdvance && (
          <div className="card p-5 border-brand-200">
            <p className="text-sm text-stone-600 mb-3">
              Current status: <span className="font-bold text-stone-900">{selectedOrder.status}</span>
            </p>
            <button
              onClick={() => handleAdvanceStatus(selectedOrder)}
              disabled={updatingStatus}
              className="btn-primary w-full"
            >
              {updatingStatus ? (
                <><Loader2 className="w-5 h-5 animate-spin" /> Updating status...</>
              ) : (
                <><Truck className="w-5 h-5" /> Mark as {nextStage}</>
              )}
            </button>
          </div>
        )}

        {selectedOrder.status === 'Delivered' && (
          <div className="card p-5 border-brand-200 bg-brand-50">
            <div className="flex items-center gap-2 text-brand-700">
              <CheckCircle2 className="w-5 h-5" />
              <p className="font-bold">Order Delivered — Remaining Payment Released</p>
            </div>
            <p className="text-sm text-stone-600 mt-2">₹{selectedOrder.remainingAmount.toLocaleString('en-IN')} has been released to your account.</p>
          </div>
        )}

        {selectedOrder.status === 'Completed' && (
          <div className="card p-5 border-brand-200 bg-brand-50">
            <div className="flex items-center gap-2 text-brand-700">
              <CheckCircle2 className="w-5 h-5" />
              <p className="font-bold">Order Completed</p>
            </div>
            <p className="text-sm text-stone-600 mt-2">Full payment received. ₹{selectedOrder.remainingAmount.toLocaleString('en-IN')} released to your account.</p>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-4">
      <div>
        <h1 className="text-2xl font-extrabold text-stone-900">Orders</h1>
        <p className="text-stone-500 mt-1">Track your crop orders and advance payments.</p>
      </div>

      {myOrders.length === 0 ? (
        <div className="card p-12 flex flex-col items-center gap-3 text-center">
          <ClipboardList className="w-12 h-12 text-stone-300" />
          <p className="text-stone-500">No orders yet.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {myOrders.map((order) => (
            <div key={order.id} className="card p-4 flex items-center gap-4 hover:shadow-md transition-shadow cursor-pointer" onClick={() => selectOrder(order.id)}>
              <img src={order.image} alt={order.crop} className="w-14 h-14 rounded-xl object-cover flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="font-bold text-stone-900">{order.crop}</p>
                  <span className="badge bg-brand-100 text-brand-700">{order.status}</span>
                </div>
                <p className="text-sm text-stone-500 mt-0.5">
                  {order.quantityKg} kg · ₹{order.pricePerKg}/kg · Buyer: {order.buyerName}
                </p>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="font-bold text-stone-900">₹{order.totalAmount.toLocaleString('en-IN')}</p>
                {order.advancePaid && !order.advanceRequested && (
                  <p className="text-xs text-amber-600 font-medium">Advance available</p>
                )}
              </div>
              <ArrowRight className="w-5 h-5 text-stone-400 flex-shrink-0" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
