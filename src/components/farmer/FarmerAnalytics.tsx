import { IndianRupee, TrendingUp, Package, Clock, BarChart3 } from 'lucide-react';
import { useApp } from '../../store';
import { MARKET_PRICES } from '../../data';
import { StatCard, SectionHeader } from '../ui';

export default function FarmerAnalytics() {
  const { orders } = useApp();
  const myOrders = orders.filter((o) => o.farmerName === 'Ramesh Kumar');

  const totalRevenue = myOrders.reduce((sum, o) => sum + o.totalAmount, 0);
  const cropsSold = myOrders.length;
  const avgPrice = cropsSold > 0 ? Math.round(totalRevenue / cropsSold) : 0;
  const pendingPayments = myOrders
    .filter((o) => o.status !== 'Completed')
    .reduce((sum, o) => sum + o.remainingAmount, 0);

  // Market price vs farmer selling price
  const comparison = MARKET_PRICES.slice(0, 4).map((mp) => {
    const farmerPrice = mp.pricePerKg + 2;
    return { crop: mp.crop, market: mp.pricePerKg, farmer: farmerPrice };
  });

  const maxPrice = Math.max(...comparison.flatMap((c) => [c.market, c.farmer]));
  const improvement = 8;

  return (
    <div className="space-y-6 pb-4">
      <div>
        <h1 className="text-2xl font-extrabold text-stone-900">Analytics</h1>
        <p className="text-stone-500 mt-1">Your sales performance and earnings overview.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={<IndianRupee className="w-5 h-5" />} label="Total Revenue" value={`₹${totalRevenue.toLocaleString('en-IN')}`} accent="brand" />
        <StatCard icon={<TrendingUp className="w-5 h-5" />} label="Avg. Selling Price" value={`₹${avgPrice}/kg`} accent="blue" />
        <StatCard icon={<Package className="w-5 h-5" />} label="Crops Sold" value={String(cropsSold)} accent="amber" />
        <StatCard icon={<Clock className="w-5 h-5" />} label="Pending Payments" value={`₹${pendingPayments.toLocaleString('en-IN')}`} accent="red" />
      </div>

      {/* Chart: Market vs Farmer price */}
      <div className="card p-5">
        <SectionHeader title="Market Price vs Your Selling Price" subtitle="See how your direct-to-buyer prices compare to mandi rates" />
        <div className="space-y-4">
          {comparison.map((c) => (
            <div key={c.crop}>
              <div className="flex items-center justify-between mb-1.5">
                <p className="font-semibold text-stone-700 text-sm">{c.crop}</p>
                <div className="flex items-center gap-4 text-xs">
                  <span className="text-stone-500">Mandi: ₹{c.market}/kg</span>
                  <span className="text-brand-600 font-semibold">You: ₹{c.farmer}/kg</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex-1 h-6 rounded-lg bg-stone-100 overflow-hidden">
                  <div className="h-full bg-stone-400 rounded-lg transition-all duration-700" style={{ width: `${(c.market / maxPrice) * 100}%` }} />
                </div>
                <div className="flex-1 h-6 rounded-lg bg-stone-100 overflow-hidden">
                  <div className="h-full bg-brand-500 rounded-lg transition-all duration-700" style={{ width: `${(c.farmer / maxPrice) * 100}%` }} />
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-6 mt-4 text-xs text-stone-500">
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-stone-400" /> Mandi Price</span>
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-brand-500" /> Your Price</span>
        </div>
      </div>

      {/* Earnings improvement */}
      <div className="card bg-gradient-to-r from-brand-600 to-brand-700 text-white p-6">
        <div className="flex items-center gap-3 mb-3">
          <BarChart3 className="w-6 h-6" />
          <p className="font-bold text-lg">Estimated Earnings Improvement</p>
        </div>
        <div className="flex items-baseline gap-3">
          <p className="text-4xl font-extrabold">+{improvement}%</p>
          <p className="text-brand-100">vs. traditional mandi selling</p>
        </div>
        <p className="text-sm text-brand-100 mt-3">
          By selling directly through FASALFLOW, you save on middleman commissions and get fair, demand-based pricing.
          This is an estimate based on mock data.
        </p>
      </div>

      {/* Monthly trend (simple bars) */}
      <div className="card p-5">
        <SectionHeader title="Monthly Sales Trend" />
        <div className="flex items-end justify-between gap-3 h-40">
          {['Jun', 'Jul', 'Aug', 'Sep'].map((month, i) => {
            const heights = [45, 62, 78, 90];
            return (
              <div key={month} className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full rounded-t-lg bg-brand-500 transition-all duration-700" style={{ height: `${heights[i]}%` }} />
                <p className="text-xs text-stone-500 font-medium">{month}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
