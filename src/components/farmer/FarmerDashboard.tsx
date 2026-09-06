import {
  TrendingUp,
  TrendingDown,
  MapPin,
  IndianRupee,
  Package,
  Clock,
  Plus,
  Store,
  ClipboardList,
  Mic,
  Sparkles,
  ShieldCheck,
  ArrowRight,
  Users,
} from 'lucide-react';
import { useApp } from '../../store';
import { useI18n } from '../../i18n';
import { MARKET_PRICES, DEMAND_POINTS } from '../../data';
import { StatCard, DemandBadge, SectionHeader } from '../ui';

export default function FarmerDashboard() {
  const { navigate, listings, orders } = useApp();
  const { t } = useI18n();

  const myListings = listings.filter((l) => l.farmerId === 'f1');
  const activeListings = myListings.filter((l) => l.status === 'Active').length;
  const myOrders = orders.filter((o) => o.farmerName === 'Ramesh Kumar');
  const totalEarnings = myOrders.reduce((sum, o) => sum + o.totalAmount, 0);
  const pendingPayments = myOrders
    .filter((o) => o.status !== 'Completed')
    .reduce((sum, o) => sum + o.remainingAmount, 0);

  const nearbyDemand = DEMAND_POINTS.filter((d) => d.demand === 'HIGH').slice(0, 4);

  const uspSteps = [
    { icon: <Sparkles className="w-5 h-5" />, label: t('dash.aiQuality'), desc: t('dash.aiQualityDesc'), color: 'bg-brand-50 text-brand-600' },
    { icon: <IndianRupee className="w-5 h-5" />, label: t('dash.fairPrice'), desc: t('dash.fairPriceDesc'), color: 'bg-blue-50 text-blue-600' },
    { icon: <Users className="w-5 h-5" />, label: t('dash.directBuyer'), desc: t('dash.directBuyerDesc'), color: 'bg-amber-50 text-amber-600' },
    { icon: <ShieldCheck className="w-5 h-5" />, label: t('dash.secureAdvance'), desc: t('dash.secureAdvanceDesc'), color: 'bg-red-50 text-red-600' },
  ];

  return (
    <div className="space-y-6 pb-4">
      {/* Welcome */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-stone-900">{t('dash.welcome')}</h1>
          <p className="text-stone-500 mt-1">{t('dash.subtitle')}</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => navigate('list-crop')} className="btn-primary">
            <Plus className="w-5 h-5" /> {t('dash.listCrop')}
          </button>
        </div>
      </div>

      {/* How FASALFLOW Helps You */}
      <div className="card p-6">
        <SectionHeader title={t('dash.howHelps')} subtitle={t('dash.howHelpsSub')} />
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          {uspSteps.map((step, i) => (
            <div key={i} className="flex items-center gap-2 flex-shrink-0">
              <div className="rounded-xl border border-stone-200 p-3 min-w-[130px]">
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${step.color}`}>
                  {step.icon}
                </div>
                <p className="font-semibold text-stone-800 text-sm mt-2">{step.label}</p>
                <p className="text-xs text-stone-400 mt-0.5">{step.desc}</p>
              </div>
              {i < uspSteps.length - 1 && (
                <ArrowRight className="w-5 h-5 text-stone-300 flex-shrink-0" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={<IndianRupee className="w-5 h-5" />} label={t('dash.totalEarnings')} value={`₹${totalEarnings.toLocaleString('en-IN')}`} sublabel={t('dash.allTime')} accent="brand" />
        <StatCard icon={<Package className="w-5 h-5" />} label={t('dash.activeListings')} value={String(activeListings)} sublabel={t('dash.currentlyListed')} accent="blue" />
        <StatCard icon={<Clock className="w-5 h-5" />} label={t('dash.pendingPayments')} value={`₹${pendingPayments.toLocaleString('en-IN')}`} sublabel={t('dash.awaitingRelease')} accent="amber" />
        <StatCard icon={<ClipboardList className="w-5 h-5" />} label={t('dash.activeOrders')} value={String(myOrders.filter(o => o.status !== 'Completed').length)} sublabel={t('dash.inProgress')} accent="red" />
      </div>

      {/* Market prices */}
      <div className="card p-5">
        <SectionHeader title={t('dash.marketPrices')} subtitle={t('dash.mandiRates')} />
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {MARKET_PRICES.map((mp) => (
            <div key={mp.crop} className="rounded-xl border border-stone-200 p-3 text-center">
              <p className="font-semibold text-stone-700 text-sm">{mp.crop}</p>
              <p className="text-lg font-bold text-stone-900 mt-1">₹{mp.pricePerKg}<span className="text-xs font-normal text-stone-400">/kg</span></p>
              <p className={`text-xs font-medium mt-1 flex items-center justify-center gap-0.5 ${mp.change >= 0 ? 'text-brand-600' : 'text-red-500'}`}>
                {mp.change >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {mp.change >= 0 ? '+' : ''}{mp.change}%
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Nearby demand + Quick actions */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="card p-5">
          <SectionHeader title={t('dash.nearbyDemand')} subtitle={t('dash.whereBuyers')} />
          <div className="space-y-2">
            {nearbyDemand.map((d, i) => (
              <div key={i} className="flex items-center justify-between rounded-xl border border-stone-200 p-3">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-stone-400" />
                  <span className="font-medium text-stone-700">{d.location}</span>
                  <span className="text-sm text-stone-400">· {d.crop}</span>
                </div>
                <DemandBadge level={d.demand} />
              </div>
            ))}
          </div>
          <button onClick={() => navigate('demand-map')} className="btn-outline w-full mt-4 text-sm">
            {t('dash.viewDemandMap')}
          </button>
        </div>

        <div className="card p-5">
          <SectionHeader title={t('dash.quickActions')} />
          <div className="grid grid-cols-2 gap-3">
            <button onClick={() => navigate('list-crop')} className="rounded-xl border border-stone-200 p-4 hover:border-brand-400 hover:bg-brand-50 transition-colors text-left">
              <Plus className="w-6 h-6 text-brand-600 mb-2" />
              <p className="font-semibold text-stone-800 text-sm">{t('dash.listCrop')}</p>
              <p className="text-xs text-stone-400 mt-0.5">{t('dash.addListing')}</p>
            </button>
            <button onClick={() => navigate('my-listings')} className="rounded-xl border border-stone-200 p-4 hover:border-brand-400 hover:bg-brand-50 transition-colors text-left">
              <Store className="w-6 h-6 text-brand-600 mb-2" />
              <p className="font-semibold text-stone-800 text-sm">{t('nav.myListings')}</p>
              <p className="text-xs text-stone-400 mt-0.5">{t('dash.manageCrops')}</p>
            </button>
            <button onClick={() => navigate('orders')} className="rounded-xl border border-stone-200 p-4 hover:border-brand-400 hover:bg-brand-50 transition-colors text-left">
              <ClipboardList className="w-6 h-6 text-brand-600 mb-2" />
              <p className="font-semibold text-stone-800 text-sm">{t('nav.orders')}</p>
              <p className="text-xs text-stone-400 mt-0.5">{t('dash.trackManage')}</p>
            </button>
            <button onClick={() => navigate('analytics')} className="rounded-xl border border-stone-200 p-4 hover:border-brand-400 hover:bg-brand-50 transition-colors text-left">
              <TrendingUp className="w-6 h-6 text-brand-600 mb-2" />
              <p className="font-semibold text-stone-800 text-sm">{t('nav.analytics')}</p>
              <p className="text-xs text-stone-400 mt-0.5">{t('dash.viewEarnings')}</p>
            </button>
          </div>
          <button
            onClick={() => navigate('list-crop')}
            className="w-full mt-3 rounded-xl border border-dashed border-brand-300 bg-brand-50/50 p-3 flex items-center justify-center gap-2 text-brand-700 font-medium text-sm hover:bg-brand-50 transition-colors"
          >
            <Mic className="w-4 h-4" /> {t('dash.voiceListing')}
          </button>
        </div>
      </div>

      {/* Active listings preview */}
      <div className="card p-5">
        <SectionHeader title={t('dash.yourListings')} />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {myListings.slice(0, 3).map((listing) => (
            <div key={listing.id} className="rounded-xl border border-stone-200 overflow-hidden">
              <img src={listing.image} alt={listing.crop} className="w-full h-32 object-cover" />
              <div className="p-3">
                <div className="flex items-center justify-between">
                  <p className="font-bold text-stone-800">{listing.crop}</p>
                  <span className="badge bg-brand-100 text-brand-700">{listing.grade}</span>
                </div>
                <p className="text-sm text-stone-500 mt-1">{listing.quantityKg} kg · ₹{listing.askingPrice}/kg</p>
                <p className="text-xs text-stone-400 mt-0.5">{listing.location}</p>
              </div>
            </div>
          ))}
        </div>
        <button onClick={() => navigate('my-listings')} className="btn-outline w-full mt-4 text-sm">
          {t('dash.viewAll')}
        </button>
      </div>
    </div>
  );
}
