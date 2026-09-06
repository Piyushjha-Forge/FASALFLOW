import { Package, Plus, MapPin } from 'lucide-react';
import { useApp } from '../../store';
import { GradeBadge, DemandBadge, RecommendedPriceRange, WhyThisPriceButton } from '../ui';

export default function MyListings() {
  const { listings, navigate } = useApp();
  const myListings = listings.filter((l) => l.farmerId === 'f1');

  return (
    <div className="space-y-6 pb-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-stone-900">My Listings</h1>
          <p className="text-stone-500 mt-1">Manage your published crop listings.</p>
        </div>
        <button onClick={() => navigate('list-crop')} className="btn-primary">
          <Plus className="w-5 h-5" /> List New Crop
        </button>
      </div>

      {myListings.length === 0 ? (
        <div className="card p-12 flex flex-col items-center gap-3 text-center">
          <Package className="w-12 h-12 text-stone-300" />
          <p className="text-stone-500">No listings yet. Start by listing your first crop!</p>
          <button onClick={() => navigate('list-crop')} className="btn-primary mt-2">List Your Crop</button>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {myListings.map((listing) => (
            <div key={listing.id} className="card overflow-hidden hover:shadow-md transition-shadow">
              <div className="relative">
                <img src={listing.image} alt={listing.crop} className="w-full h-40 object-cover" />
                <div className="absolute top-2 right-2">
                  <span className={`badge ${listing.status === 'Active' ? 'bg-white/90 text-brand-700' : 'bg-white/90 text-stone-600'}`}>
                    {listing.status}
                  </span>
                </div>
              </div>
              <div className="p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <p className="font-bold text-stone-900 text-lg">{listing.crop}</p>
                  <GradeBadge grade={listing.grade} />
                </div>

                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <p className="text-stone-400 text-xs">Quantity</p>
                    <p className="font-semibold text-stone-700">{listing.quantityKg} kg</p>
                  </div>
                  <div>
                    <p className="text-stone-400 text-xs">Quality Score</p>
                    <p className="font-semibold text-stone-700">{listing.qualityScore}/100</p>
                  </div>
                  <div>
                    <p className="text-stone-400 text-xs">AI Grade</p>
                    <p className="font-semibold text-stone-700">Grade {listing.grade}</p>
                  </div>
                  <div>
                    <p className="text-stone-400 text-xs">Farmer Price</p>
                    <p className="font-semibold text-brand-600">₹{listing.askingPrice}/kg</p>
                  </div>
                </div>

                <RecommendedPriceRange crop={listing.crop} className="block" />

                <div className="flex items-center justify-between border-t border-stone-100 pt-3">
                  <div className="flex items-center gap-1.5 text-sm text-stone-500">
                    <MapPin className="w-4 h-4" /> {listing.location}
                  </div>
                  <DemandBadge level={listing.demand} />
                </div>

                <WhyThisPriceButton listing={listing} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
