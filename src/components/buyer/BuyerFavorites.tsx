import { Heart, Star, MapPin, Eye } from 'lucide-react';
import { useApp } from '../../store';
import { GradeBadge } from '../ui';

export default function BuyerFavorites() {
  const { listings, favorites, navigate, selectListing } = useApp();

  const favListings = listings.filter((l) => favorites.includes(l.id));

  const handleView = (id: string) => {
    selectListing(id);
    navigate('buyer-detail');
  };

  return (
    <div className="space-y-6 pb-4">
      <div>
        <h1 className="text-2xl font-extrabold text-stone-900">Favorites</h1>
        <p className="text-stone-500 mt-1">Your saved crop listings.</p>
      </div>

      {favListings.length === 0 ? (
        <div className="card p-12 flex flex-col items-center gap-3 text-center">
          <Heart className="w-12 h-12 text-stone-300" />
          <p className="text-stone-500">No favorites yet. Tap the heart icon on any listing to save it.</p>
          <button onClick={() => navigate('marketplace')} className="btn-primary mt-2">Browse Marketplace</button>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {favListings.map((listing) => (
            <div key={listing.id} className="card overflow-hidden hover:shadow-md transition-shadow">
              <img src={listing.image} alt={listing.crop} className="w-full h-40 object-cover" />
              <div className="p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <p className="font-bold text-stone-900 text-lg">{listing.crop}</p>
                  <GradeBadge grade={listing.grade} />
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-stone-500">{listing.quantityKg} kg</span>
                  <span className="font-bold text-brand-600">₹{listing.askingPrice}/kg</span>
                </div>
                <div className="flex items-center justify-between text-sm text-stone-500">
                  <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {listing.location}</span>
                  <span className="flex items-center gap-1"><Star className="w-4 h-4 text-amber-500 fill-amber-500" /> {listing.farmerRating}</span>
                </div>
                <button onClick={() => handleView(listing.id)} className="btn-outline w-full text-sm">
                  <Eye className="w-4 h-4" /> View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
