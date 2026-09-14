import { useState } from 'react';
import { ArrowRight, ClipboardList, CheckCircle2, Loader2 } from 'lucide-react';
import { useApp } from '../../store';
import OrderTracking from '../OrderTracking';

export default function BuyerOrders() {
  const { orders, selectOrder, selectedOrderId, updateOrder } = useApp();
  const [confirming, setConfirming] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  const myOrders = orders.filter((o) => o.buyerName === 'Delhi Fresh Foods');
  const selectedOrder = myOrders.find((o) => o.id === selectedOrderId);

  const handleConfirmDelivery = () => {
    if (!selectedOrder) return;
    setConfirming(true);
    setTimeout(() => {
      updateOrder(selectedOrder.id, { status: 'Completed' });
      setConfirming(false);
      setConfirmed(true);
    }, 2000);
  };

  if (selectedOrder) {
    return (
      <div className="space-y-6 pb-4 max-w-3xl mx-auto">
        <button onClick={() => selectOrder('')} className="btn-outline text-sm">
          ← Back to Orders
        </button>
        <OrderTracking order={selectedOrder} role="buyer" />

        {selectedOrder.status === 'Delivered' && !confirmed && (
          <div className="card p-5 border-brand-200">
            <div className="flex items-center gap-2 mb-3">
              <CheckCircle2 className="w-5 h-5 text-brand-600" />
              <p className="font-bold text-stone-900">Confirm Delivery</p>
            </div>
            <p className="text-sm text-stone-500 mb-4">
              Confirm receipt of your order to release the remaining 70% payment to the farmer.
            </p>
            <button onClick={handleConfirmDelivery} disabled={confirming} className="btn-primary w-full">
              {confirming ? (
                <><Loader2 className="w-5 h-5 animate-spin" /> Confirming delivery...</>
              ) : (
                <><CheckCircle2 className="w-5 h-5" /> Confirm Delivery</>
              )}
            </button>
          </div>
        )}

        {(confirmed || selectedOrder.status === 'Completed') && (
          <div className="card p-5 border-brand-200 bg-brand-50 animate-fade-in">
            <div className="flex items-center gap-2 text-brand-700">
              <CheckCircle2 className="w-5 h-5" />
              <p className="font-bold">Delivery Confirmed</p>
            </div>
            <p className="text-sm text-stone-600 mt-2">
              Remaining payment of ₹{selectedOrder.remainingAmount.toLocaleString('en-IN')} has been released to the farmer.
            </p>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-4">
      <div>
        <h1 className="text-2xl font-extrabold text-stone-900">My Orders</h1>
        <p className="text-stone-500 mt-1">Track your purchases and delivery status.</p>
      </div>

      {myOrders.length === 0 ? (
        <div className="card p-12 flex flex-col items-center gap-3 text-center">
          <ClipboardList className="w-12 h-12 text-stone-300" />
          <p className="text-stone-500">No orders yet. Browse the marketplace to get started!</p>
        </div>
      ) : (
        <div className="space-y-3">
          {myOrders.map((order) => (
            <div key={order.id} className="card p-4 flex items-center gap-4 hover:shadow-md transition-shadow cursor-pointer" onClick={() => { selectOrder(order.id); setConfirmed(order.status === 'Completed'); }}>
              <img src={order.image} alt={order.crop} className="w-14 h-14 rounded-xl object-cover flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="font-bold text-stone-900">{order.crop}</p>
                  <span className="badge bg-brand-100 text-brand-700">{order.status}</span>
                </div>
                <p className="text-sm text-stone-500 mt-0.5">
                  {order.quantityKg} kg · ₹{order.pricePerKg}/kg · Farmer: {order.farmerName}
                </p>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="font-bold text-stone-900">₹{order.totalAmount.toLocaleString('en-IN')}</p>
              </div>
              <ArrowRight className="w-5 h-5 text-stone-400 flex-shrink-0" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
