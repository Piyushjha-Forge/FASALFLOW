import { Sprout, MapPin, Phone, Star, ShieldCheck, Award, TrendingUp } from 'lucide-react';
import { useApp } from '../../store';
import { FARMER_IMAGES } from '../../data';
import { maskPhone } from '../../utils';

export default function FarmerProfile() {
  const { listings, orders, logout } = useApp();
  const myListings = listings.filter((l) => l.farmerId === 'f1');
  const myOrders = orders.filter((o) => o.farmerName === 'Ramesh Kumar');
  const totalEarnings = myOrders.reduce((sum, o) => sum + o.totalAmount, 0);

  return (
    <div className="space-y-6 pb-4 max-w-2xl mx-auto">
      <div>
        <h1 className="text-2xl font-extrabold text-stone-900">Profile</h1>
      </div>

      <div className="card p-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center overflow-hidden">
            <img src={FARMER_IMAGES['Ramesh Kumar']} alt="Ramesh Kumar" className="w-full h-full object-cover" />
          </div>
          <div>
            <p className="text-xl font-bold text-stone-900">Ramesh Kumar</p>
            <p className="text-sm text-stone-500 flex items-center gap-1.5 mt-0.5">
              <MapPin className="w-4 h-4" /> Jaipur, Rajasthan
            </p>
            <p className="text-sm text-stone-500 flex items-center gap-1.5 mt-0.5">
              <Phone className="w-4 h-4" /> {maskPhone('+91 98765 43210')}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 mt-5">
          <div className="rounded-xl bg-stone-50 p-3 text-center">
            <p className="text-xs text-stone-500">Rating</p>
            <p className="font-bold text-stone-800 mt-1 flex items-center justify-center gap-1">
              <Star className="w-4 h-4 text-amber-500 fill-amber-500" /> 4.7
            </p>
          </div>
          <div className="rounded-xl bg-stone-50 p-3 text-center">
            <p className="text-xs text-stone-500">Listings</p>
            <p className="font-bold text-stone-800 mt-1">{myListings.length}</p>
          </div>
          <div className="rounded-xl bg-stone-50 p-3 text-center">
            <p className="text-xs text-stone-500">Orders</p>
            <p className="font-bold text-stone-800 mt-1">{myOrders.length}</p>
          </div>
        </div>
      </div>

      <div className="card p-5">
        <h3 className="font-bold text-stone-900 mb-4">Achievements</h3>
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-stone-200 p-3 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <p className="font-semibold text-stone-800 text-sm">Verified Farmer</p>
              <p className="text-xs text-stone-400">KYC completed</p>
            </div>
          </div>
          <div className="rounded-xl border border-stone-200 p-3 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="font-semibold text-stone-800 text-sm">Trusted Seller</p>
              <p className="text-xs text-stone-400">10+ orders</p>
            </div>
          </div>
          <div className="rounded-xl border border-stone-200 p-3 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <p className="font-semibold text-stone-800 text-sm">Top Earner</p>
              <p className="text-xs text-stone-400">₹{totalEarnings.toLocaleString('en-IN')}+</p>
            </div>
          </div>
          <div className="rounded-xl border border-stone-200 p-3 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center">
              <Sprout className="w-5 h-5" />
            </div>
            <div>
              <p className="font-semibold text-stone-800 text-sm">AI Graded</p>
              <p className="text-xs text-stone-400">Quality certified</p>
            </div>
          </div>
        </div>
      </div>

      <button onClick={logout} className="btn-outline w-full text-red-600 border-red-200 hover:bg-red-50">
        Switch Role
      </button>
    </div>
  );
}
