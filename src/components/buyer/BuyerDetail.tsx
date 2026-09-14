import { useState } from 'react';
import {
  ArrowLeft,
  MapPin,
  Star,
  ShieldCheck,
  IndianRupee,
  CheckCircle2,
  Loader2,
  Sparkles,
  TrendingUp,
  User,
} from 'lucide-react';
import { useApp } from '../../store';
import { GradeBadge, DemandBadge, ProgressBar, RecommendedPriceRange, WhyThisPriceButton, PaymentFlowDiagram, DirectFromFarmerBadge } from '../ui';
import type { Order } from '../../types';

export default function BuyerDetail() {
  const { listings, selectedListingId, navigate, addOrder, updateListing, orders, selectOrder } = useApp();
  const [showCheckout, setShowCheckout] = useState(false);
  const [paying, setPaying] = useState(false);
  const [paymentDone, setPaymentDone] = useState(false);
  const [newOrderId, setNewOrderId] = useState<string | null>(null);

  const listing = listings.find((l) => l.id === selectedListingId);

  if (!listing) {
    return (
      <div className="text-center py-12">
        <p className="text-stone-500">Listing not found.</p>
        <button onClick={() => navigate('marketplace')} className="btn-primary mt-4">Back to Marketplace</button>
      </div>
    );
  }

  const total = listing.quantityKg * listing.askingPrice;
  const advanceAmount = Math.round(total * 0.3);
  const remainingAmount = total - advanceAmount;

  const handlePayAdvance = () => {
    setPaying(true);
    setTimeout(() => {
      const orderId = `o${Date.now()}`;
      const order: Order = {
        id: orderId,
        listingId: listing.id,
        crop: listing.crop,
        image: listing.image,
        quantityKg: listing.quantityKg,
        pricePerKg: listing.askingPrice,
        totalAmount: total,
        advancePercent: 30,
        advanceAmount,
        remainingAmount,
        status: 'Advance Secured',
        buyerName: 'Delhi Fresh Foods',
        buyerLocation: 'Delhi',
        farmerName: listing.farmerName,
        farmerLocation: listing.location,
        createdAt: new Date().toISOString().split('T')[0],
        advancePaid: true,
        advanceRequested: false,
        estimatedDelivery: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) + ', 6:00 PM',
      };
      addOrder(order);
      updateListing(listing.id, { status: 'Pending' });
      setNewOrderId(orderId);
      setPaymentDone(true);
      setPaying(false);
    }, 2500);
  };

  if (paymentDone && newOrderId) {
    return (
      <div className="space-y-6 pb-4 max-w-2xl mx-auto">
        <div className="card p-8 text-center border-brand-200 animate-fade-in">
          <div className="w-16 h-16 rounded-full bg-brand-100 flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-8 h-8 text-brand-600" />
          </div>
          <h2 className="text-xl font-bold text-stone-900">Advance Payment Secured!</h2>
          <p className="text-stone-500 mt-1">Your order has been placed successfully.</p>

          <div className="mt-6 space-y-2 text-left max-w-sm mx-auto">
            <p className="text-sm text-stone-700 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-brand-600" /> Advance Payment Secured
            </p>
            <p className="text-sm text-stone-700 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-brand-600" /> Farmer Notified
            </p>
            <p className="text-sm text-stone-700 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-brand-600" /> Order Confirmed
            </p>
          </div>

          <p className="text-xs text-stone-400 mt-4">Secure Payment Simulation — Prototype only, no real financial transaction.</p>

          <div className="flex gap-3 mt-6">
            <button
              onClick={() => { selectOrder(newOrderId); navigate('orders'); }}
              className="btn-primary flex-1"
            >
              Track Order
            </button>
            <button onClick={() => navigate('marketplace')} className="btn-outline flex-1">
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-4 max-w-3xl mx-auto">
      <button onClick={() => navigate('marketplace')} className="btn-outline text-sm">
        <ArrowLeft className="w-4 h-4" /> Back to Marketplace
      </button>

      {/* Listing detail */}
      <div className="card overflow-hidden">
        <div className="relative">
          <img src={listing.image} alt={listing.crop} className="w-full h-56 object-cover" />
          <div className="absolute top-3 left-3">
            <DirectFromFarmerBadge />
          </div>
        </div>
        <div className="p-6 space-y-4">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-2xl font-extrabold text-stone-900">{listing.crop}</h1>
              <p className="text-stone-500 mt-1">{listing.quantityKg} kg available</p>
            </div>
            <div className="flex gap-2">
              <GradeBadge grade={listing.grade} />
              <DemandBadge level={listing.demand} />
            </div>
          </div>

          {listing.description && (
            <p className="text-sm text-stone-600">{listing.description}</p>
          )}

          {/* AI Quality */}
          <div className="rounded-xl border border-brand-200 bg-brand-50 p-4">
            <p className="font-semibold text-brand-700 flex items-center gap-1.5 mb-3">
              <Sparkles className="w-4 h-4" /> AI Quality Report
            </p>
            <div className="mb-3">
              <div className="flex items-center justify-between mb-1">
                <p className="text-sm text-stone-600">Quality Score</p>
                <p className="font-bold text-stone-900">{listing.qualityScore}/100</p>
              </div>
              <ProgressBar value={listing.qualityScore} />
            </div>
            <div className="grid grid-cols-3 gap-2 text-center text-sm">
              <div><p className="text-xs text-stone-500">Freshness</p><p className="font-semibold text-stone-700">{listing.freshness}</p></div>
              <div><p className="text-xs text-stone-500">Defects</p><p className="font-semibold text-stone-700">{listing.defects}</p></div>
              <div><p className="text-xs text-stone-500">Grade</p><p className="font-semibold text-stone-700">{listing.grade}</p></div>
            </div>
          </div>

          {/* Price */}
          <div className="flex items-center justify-between border-t border-stone-100 pt-4">
            <div>
              <p className="text-3xl font-extrabold text-brand-600">₹{listing.askingPrice}<span className="text-base font-normal text-stone-400">/kg</span></p>
              <RecommendedPriceRange crop={listing.crop} className="mt-0.5 block" />
              <div className="mt-1.5">
                <WhyThisPriceButton listing={listing} />
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs text-stone-400">Total Value</p>
              <p className="text-xl font-bold text-stone-900">₹{total.toLocaleString('en-IN')}</p>
            </div>
          </div>

          {/* Farmer info */}
          <div className="rounded-xl border border-stone-200 p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center">
              <User className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-stone-800">{listing.farmerName}</p>
              <p className="text-sm text-stone-500 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" /> {listing.location}
              </p>
            </div>
            <div className="flex items-center gap-1 text-sm">
              <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
              <span className="font-semibold text-stone-700">{listing.farmerRating}</span>
            </div>
          </div>

          {!showCheckout ? (
            <button onClick={() => setShowCheckout(true)} className="btn-primary w-full text-base py-3.5">
              Buy Now
            </button>
          ) : (
            <div className="space-y-4 animate-fade-in">
              {/* Order summary */}
              <div className="rounded-xl border border-stone-200 p-4 space-y-2">
                <p className="font-bold text-stone-900 mb-2">Order Summary</p>
                <div className="flex justify-between text-sm"><span className="text-stone-500">Crop</span><span className="font-medium text-stone-700">{listing.crop}</span></div>
                <div className="flex justify-between text-sm"><span className="text-stone-500">Quantity</span><span className="font-medium text-stone-700">{listing.quantityKg} kg</span></div>
                <div className="flex justify-between text-sm"><span className="text-stone-500">Price</span><span className="font-medium text-stone-700">₹{listing.askingPrice}/kg</span></div>
                <div className="flex justify-between text-sm border-t border-stone-100 pt-2"><span className="text-stone-500 font-semibold">Order Value</span><span className="font-bold text-stone-900">₹{total.toLocaleString('en-IN')}</span></div>
              </div>

              {/* Payment breakdown */}
              <div className="rounded-xl border border-brand-200 bg-brand-50 p-4 space-y-3">
                <p className="font-semibold text-brand-700 flex items-center gap-1.5">
                  <ShieldCheck className="w-5 h-5" /> Secure Payment Simulation
                </p>
                <p className="text-sm text-stone-600">Payment is held securely until order delivery.</p>
                <div className="grid grid-cols-3 gap-3">
                  <div className="rounded-lg bg-white p-3 text-center">
                    <p className="text-xs text-stone-500">Advance (30%)</p>
                    <p className="font-bold text-stone-900 mt-1">₹{advanceAmount.toLocaleString('en-IN')}</p>
                  </div>
                  <div className="rounded-lg bg-white p-3 text-center">
                    <p className="text-xs text-stone-500">Remaining (70%)</p>
                    <p className="font-bold text-stone-900 mt-1">₹{remainingAmount.toLocaleString('en-IN')}</p>
                  </div>
                  <div className="rounded-lg bg-white p-3 text-center">
                    <p className="text-xs text-stone-500">Total</p>
                    <p className="font-bold text-stone-900 mt-1">₹{total.toLocaleString('en-IN')}</p>
                  </div>
                </div>
              </div>

              {/* Payment flow diagram */}
              <PaymentFlowDiagram />

              <button onClick={handlePayAdvance} disabled={paying} className="btn-primary w-full text-base py-3.5">
                {paying ? (
                  <><Loader2 className="w-5 h-5 animate-spin" /> Processing Payment...</>
                ) : (
                  <><IndianRupee className="w-5 h-5" /> Pay Advance ₹{advanceAmount.toLocaleString('en-IN')}</>
                )}
              </button>
              <p className="text-center text-xs text-stone-400">Secure Payment Simulation — Prototype only, no real financial transaction.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
