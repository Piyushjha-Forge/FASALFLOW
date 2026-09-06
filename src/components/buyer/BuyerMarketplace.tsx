import { useState, useMemo } from 'react';
import { Search, MapPin, Star, Filter, Heart, Eye, ShoppingCart } from 'lucide-react';
import { useApp } from '../../store';
import { GradeBadge, DemandBadge, RecommendedPriceRange, WhyThisPriceButton, DirectFromFarmerBadge } from '../ui';
import { CROP_SUGGESTED_PRICES } from '../../data';
import type { CropName, Grade, Listing } from '../../types';

const CROPS: (CropName | 'All')[] = ['All', 'Tomato', 'Potato', 'Onion', 'Wheat', 'Rice'];
const GRADES: (Grade | 'All')[] = ['All', 'A', 'B', 'C'];
const SORTS = ['Recommended', 'Price: Low to High', 'Price: High to Low', 'Highest Quality'] as const;

function ListingCard({ listing, onView, onBuy, isFavorite, onToggleFav }: {
  listing: Listing;
  onView: () => void;
  onBuy: () => void;
  isFavorite: boolean;
  onToggleFav: () => void;
}) {
  return (
    <div className="card overflow-hidden hover:shadow-md transition-shadow flex flex-col">
      <div className="relative">
        <img src={listing.image} alt={listing.crop} className="w-full h-40 object-cover" />
        <button
          onClick={(e) => { e.stopPropagation(); onToggleFav(); }}
          className="absolute top-2 right-2 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center hover:bg-white transition-colors"
        >
          <Heart className={`w-4.5 h-4.5 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-stone-400'}`} />
        </button>
        <div className="absolute top-2 left-2">
          <DirectFromFarmerBadge />
        </div>
      </div>
      <div className="p-4 space-y-3 flex-1 flex flex-col">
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
        </div>

        <div className="flex items-center justify-between border-t border-stone-100 pt-3">
          <div>
            <p className="text-lg font-bold text-brand-600">₹{listing.askingPrice}<span className="text-xs font-normal text-stone-400">/kg</span></p>
            <RecommendedPriceRange crop={listing.crop} />
          </div>
          <div className="flex items-center gap-1 text-sm text-stone-500">
            <MapPin className="w-4 h-4" /> {listing.location}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-sm">
            <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
            <span className="font-medium text-stone-700">{listing.farmerRating}</span>
            <span className="text-stone-400 text-xs">· {listing.farmerName}</span>
          </div>
          <DemandBadge level={listing.demand} />
        </div>

        <WhyThisPriceButton listing={listing} />

        <div className="flex gap-2 mt-auto pt-1">
          <button onClick={onView} className="btn-outline flex-1 text-sm">
            <Eye className="w-4 h-4" /> Details
          </button>
          <button onClick={onBuy} className="btn-primary flex-1 text-sm">
            <ShoppingCart className="w-4 h-4" /> Buy Now
          </button>
        </div>
      </div>
    </div>
  );
}

export default function BuyerMarketplace() {
  const { listings, navigate, selectListing, favorites, toggleFavorite } = useApp();
  const [search, setSearch] = useState('');
  const [cropFilter, setCropFilter] = useState<CropName | 'All'>('All');
  const [gradeFilter, setGradeFilter] = useState<Grade | 'All'>('All');
  const [locationFilter, setLocationFilter] = useState('All');
  const [sortBy, setSortBy] = useState<typeof SORTS[number]>('Recommended');
  const [showFilters, setShowFilters] = useState(false);

  const locations = useMemo(() => {
    const set = new Set(listings.map((l) => l.location));
    return ['All', ...Array.from(set)];
  }, [listings]);

  const filtered = useMemo(() => {
    let result = listings.filter((l) => l.status === 'Active');
    if (search) result = result.filter((l) => l.crop.toLowerCase().includes(search.toLowerCase()) || l.farmerName.toLowerCase().includes(search.toLowerCase()));
    if (cropFilter !== 'All') result = result.filter((l) => l.crop === cropFilter);
    if (gradeFilter !== 'All') result = result.filter((l) => l.grade === gradeFilter);
    if (locationFilter !== 'All') result = result.filter((l) => l.location === locationFilter);

    switch (sortBy) {
      case 'Price: Low to High': result = [...result].sort((a, b) => a.askingPrice - b.askingPrice); break;
      case 'Price: High to Low': result = [...result].sort((a, b) => b.askingPrice - a.askingPrice); break;
      case 'Highest Quality': result = [...result].sort((a, b) => b.qualityScore - a.qualityScore); break;
      case 'Recommended':
        result = [...result].sort((a, b) => {
          const aInRange = a.askingPrice >= CROP_SUGGESTED_PRICES[a.crop]?.low && a.askingPrice <= CROP_SUGGESTED_PRICES[a.crop]?.high ? 0 : 1;
          const bInRange = b.askingPrice >= CROP_SUGGESTED_PRICES[b.crop]?.low && b.askingPrice <= CROP_SUGGESTED_PRICES[b.crop]?.high ? 0 : 1;
          return aInRange - bInRange;
        });
        break;
    }
    return result;
  }, [listings, search, cropFilter, gradeFilter, locationFilter, sortBy]);

  const handleView = (id: string) => {
    selectListing(id);
    navigate('buyer-detail');
  };

  const handleBuy = (id: string) => {
    selectListing(id);
    navigate('buyer-detail');
  };

  return (
    <div className="space-y-6 pb-4">
      <div>
        <h1 className="text-2xl font-extrabold text-stone-900">Marketplace</h1>
        <p className="text-stone-500 mt-1">Browse quality crops directly from verified farmers.</p>
      </div>

      {/* Search + filter toggle */}
      <div className="flex gap-2">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search crops or farmers..."
            className="w-full rounded-xl border border-stone-300 pl-10 pr-4 py-2.5 text-stone-800 focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>
        <button onClick={() => setShowFilters(!showFilters)} className="btn-outline px-4">
          <Filter className="w-5 h-5" />
        </button>
      </div>

      {/* Filters */}
      {showFilters && (
        <div className="card p-4 space-y-4 animate-fade-in">
          <div>
            <p className="text-sm font-semibold text-stone-700 mb-2">Crop</p>
            <div className="flex flex-wrap gap-2">
              {CROPS.map((c) => (
                <button
                  key={c}
                  onClick={() => setCropFilter(c)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${cropFilter === c ? 'bg-brand-600 text-white' : 'bg-stone-100 text-stone-600'}`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold text-stone-700 mb-2">Quality Grade</p>
            <div className="flex flex-wrap gap-2">
              {GRADES.map((g) => (
                <button
                  key={g}
                  onClick={() => setGradeFilter(g)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${gradeFilter === g ? 'bg-brand-600 text-white' : 'bg-stone-100 text-stone-600'}`}
                >
                  {g === 'All' ? 'All Grades' : `Grade ${g}`}
                </button>
              ))}
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <p className="text-sm font-semibold text-stone-700 mb-2">Location</p>
              <select value={locationFilter} onChange={(e) => setLocationFilter(e.target.value)} className="w-full rounded-xl border border-stone-300 px-3 py-2 text-stone-800 bg-white focus:outline-none focus:ring-2 focus:ring-brand-500">
                {locations.map((l) => <option key={l} value={l}>{l === 'All' ? 'All Locations' : l}</option>)}
              </select>
            </div>
            <div>
              <p className="text-sm font-semibold text-stone-700 mb-2">Sort By</p>
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value as typeof SORTS[number])} className="w-full rounded-xl border border-stone-300 px-3 py-2 text-stone-800 bg-white focus:outline-none focus:ring-2 focus:ring-brand-500">
                {SORTS.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Results count */}
      <p className="text-sm text-stone-500">{filtered.length} listings found</p>

      {/* Listings grid */}
      {filtered.length === 0 ? (
        <div className="card p-12 text-center text-stone-500">No listings match your filters.</div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((listing) => (
            <ListingCard
              key={listing.id}
              listing={listing}
              onView={() => handleView(listing.id)}
              onBuy={() => handleBuy(listing.id)}
              isFavorite={favorites.includes(listing.id)}
              onToggleFav={() => toggleFavorite(listing.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
