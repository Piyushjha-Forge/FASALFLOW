import { Store, MapPin, Phone, Star, ShieldCheck, Package, ShoppingBag } from 'lucide-react';
import { useApp } from '../../store';
import { maskPhone } from '../../utils';

export default function BuyerProfile() {
  const { orders, favorites, logout } = useApp();
  const myOrders = orders.filter((o) => o.buyerName === 'Delhi Fresh Foods');
  const totalSpent = myOrders.reduce((sum, o) => sum + o.totalAmount, 0);

  return (
    <div className="space-y-6 pb-4 max-w-2xl mx-auto">
      <div>
        <h1 className="text-2xl font-extrabold text-stone-900">Profile</h1>
      </div>

      <div className="card p-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <Store className="w-8 h-8" />
          </div>
          <div>
            <p className="text-xl font-bold text-stone-900">Delhi Fresh Foods</p>
            <p className="text-sm text-stone-500 flex items-center gap-1.5 mt-0.5">
              <MapPin className="w-4 h-4" /> Delhi
            </p>
            <p className="text-sm text-stone-500 flex items-center gap-1.5 mt-0.5">
              <Phone className="w-4 h-4" /> {maskPhone('+91 99887 76655')}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 mt-5">
          <div className="rounded-xl bg-stone-50 p-3 text-center">
            <p className="text-xs text-stone-500">Rating</p>
            <p className="font-bold text-stone-800 mt-1 flex items-center justify-center gap-1">
              <Star className="w-4 h-4 text-amber-500 fill-amber-500" /> 4.6
            </p>
          </div>
          <div className="rounded-xl bg-stone-50 p-3 text-center">
            <p className="text-xs text-stone-500">Orders</p>
            <p className="font-bold text-stone-800 mt-1">{myOrders.length}</p>
          </div>
          <div className="rounded-xl bg-stone-50 p-3 text-center">
            <p className="text-xs text-stone-500">Favorites</p>
            <p className="font-bold text-stone-800 mt-1">{favorites.length}</p>
          </div>
        </div>
      </div>

      <div className="card p-5">
        <h3 className="font-bold text-stone-900 mb-4">Account Summary</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between rounded-xl border border-stone-200 p-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <p className="font-semibold text-stone-800 text-sm">Total Spent</p>
                <p className="text-xs text-stone-400">Across all orders</p>
              </div>
            </div>
            <p className="font-bold text-stone-900">₹{totalSpent.toLocaleString('en-IN')}</p>
          </div>
          <div className="flex items-center justify-between rounded-xl border border-stone-200 p-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                <Package className="w-5 h-5" />
              </div>
              <div>
                <p className="font-semibold text-stone-800 text-sm">Active Orders</p>
                <p className="text-xs text-stone-400">In progress</p>
              </div>
            </div>
            <p className="font-bold text-stone-900">{myOrders.filter((o) => o.status !== 'Completed').length}</p>
          </div>
          <div className="flex items-center justify-between rounded-xl border border-stone-200 p-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="font-semibold text-stone-800 text-sm">Verified Buyer</p>
                <p className="text-xs text-stone-400">KYC completed</p>
              </div>
            </div>
            <span className="badge bg-brand-100 text-brand-700">Verified</span>
          </div>
        </div>
      </div>

      <button onClick={logout} className="btn-outline w-full text-red-600 border-red-200 hover:bg-red-50">
        Switch Role
      </button>
    </div>
  );
}
