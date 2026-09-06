import { useState } from 'react';
import {
  Sparkles,
  ImagePlus,
  Mic,
  CheckCircle2,
  Loader2,
  IndianRupee,
  Info,
  TrendingUp,
  MapPin,
  Package,
  Calendar,
  Upload,
  ChevronRight,
} from 'lucide-react';
import { useApp } from '../../store';
import { CROP_IMAGES, CROP_SUGGESTED_PRICES } from '../../data';
import type { Listing, CropName, Grade } from '../../types';
import { GradeBadge, DemandBadge, ProgressBar } from '../ui';

const CROPS: CropName[] = ['Tomato', 'Potato', 'Onion', 'Wheat', 'Rice'];
const LOCATIONS = ['Jaipur', 'Kota', 'Alwar', 'Delhi', 'Gurugram', 'Agra'];

export default function ListCrop() {
  const { addListing, navigate } = useApp();

  const [crop, setCrop] = useState<CropName>('Tomato');
  const [quantity, setQuantity] = useState('500');
  const [expectedPrice, setExpectedPrice] = useState('28');
  const [location, setLocation] = useState('Jaipur');
  const [harvestDate, setHarvestDate] = useState('2026-09-04');
  const [imageUploaded, setImageUploaded] = useState(false);
  const [voiceActive, setVoiceActive] = useState(false);
  const [voiceDone, setVoiceDone] = useState(false);

  const [analyzing, setAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<Listing | null>(null);

  const handleVoice = () => {
    setVoiceActive(true);
    setVoiceDone(false);
    setTimeout(() => {
      setCrop('Tomato');
      setQuantity('500');
      setExpectedPrice('28');
      setLocation('Jaipur');
      setVoiceActive(false);
      setVoiceDone(true);
    }, 2000);
  };

  const handleAnalyze = () => {
    setAnalyzing(true);
    setAnalysis(null);
    setTimeout(() => {
      const suggested = CROP_SUGGESTED_PRICES[crop];
      const midPrice = Math.round((suggested.low + suggested.high) / 2);
      const qualityScore = 91;
      const grade: Grade = qualityScore >= 85 ? 'A' : qualityScore >= 70 ? 'B' : 'C';
      const result: Listing = {
        id: `l${Date.now()}`,
        crop,
        image: CROP_IMAGES[crop],
        quantityKg: parseInt(quantity) || 500,
        recommendedPrice: midPrice,
        askingPrice: parseInt(expectedPrice) || midPrice,
        location,
        harvestDate,
        grade,
        qualityScore,
        freshness: 'High',
        defects: 'Low',
        demand: 'HIGH',
        status: 'Active',
        farmerName: 'Ramesh Kumar',
        farmerRating: 4.7,
        farmerId: 'f1',
        description: 'AI-graded quality crop ready for sale.',
      };
      setAnalysis(result);
      setAnalyzing(false);
    }, 2500);
  };

  const handlePublish = () => {
    if (!analysis) return;
    addListing(analysis);
    navigate('my-listings');
  };

  return (
    <div className="space-y-6 pb-4 max-w-3xl mx-auto">
      <div>
        <h1 className="text-2xl font-extrabold text-stone-900">List Your Crop</h1>
        <p className="text-stone-500 mt-1">Add your crop, get AI quality grading, and publish to the marketplace.</p>
      </div>

      {/* Step indicators */}
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-2 flex-1">
          <div className="w-7 h-7 rounded-full bg-brand-600 text-white flex items-center justify-center text-xs font-bold">1</div>
          <span className="text-sm font-semibold text-stone-700">Add Your Crop</span>
        </div>
        <ChevronRight className="w-4 h-4 text-stone-300" />
        <div className="flex items-center gap-2 flex-1">
          <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${analyzing || analysis ? 'bg-brand-600 text-white' : 'bg-stone-200 text-stone-500'}`}>2</div>
          <span className={`text-sm font-semibold ${analyzing || analysis ? 'text-stone-700' : 'text-stone-400'}`}>AI Analysis</span>
        </div>
        <ChevronRight className="w-4 h-4 text-stone-300" />
        <div className="flex items-center gap-2 flex-1">
          <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${analysis ? 'bg-brand-600 text-white' : 'bg-stone-200 text-stone-500'}`}>3</div>
          <span className={`text-sm font-semibold ${analysis ? 'text-stone-700' : 'text-stone-400'}`}>Publish</span>
        </div>
      </div>

      {/* Voice demo */}
      <div className="card p-4">
        <div className="flex items-center gap-2 mb-2">
          <span className="badge bg-blue-100 text-blue-700">Voice Demo</span>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={handleVoice}
            disabled={voiceActive}
            className="relative w-12 h-12 rounded-full bg-brand-600 text-white flex items-center justify-center hover:bg-brand-700 transition-colors flex-shrink-0"
          >
            {voiceActive && <span className="pulse-ring absolute inset-0 rounded-full" />}
            <Mic className="w-5 h-5 relative z-10" />
          </button>
          <div className="flex-1">
            {voiceActive ? (
              <div>
                <p className="text-stone-600 font-medium">"Namaste! Aap kya bechna chahte hain?"</p>
                <p className="text-sm text-stone-400 mt-0.5">Listening...</p>
              </div>
            ) : voiceDone ? (
              <div>
                <p className="text-brand-700 font-medium">Heard: "500 kg Tomato"</p>
                <p className="text-sm text-stone-400 mt-0.5">Form auto-filled — check the fields below.</p>
              </div>
            ) : (
              <p className="text-stone-600 font-medium">Tap to speak — Voice-friendly listing (demo)</p>
            )}
          </div>
        </div>
      </div>

      {/* STEP 1: Form */}
      <div className="card p-6 space-y-5">
        <div className="flex items-center gap-2 mb-1">
          <div className="w-6 h-6 rounded-full bg-brand-600 text-white flex items-center justify-center text-xs font-bold">1</div>
          <h2 className="font-bold text-stone-900">Add Your Crop</h2>
        </div>

        <div>
          <label className="block text-sm font-semibold text-stone-700 mb-1.5">Crop Name</label>
          <div className="flex flex-wrap gap-2">
            {CROPS.map((c) => (
              <button
                key={c}
                onClick={() => setCrop(c)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                  crop === c ? 'bg-brand-600 text-white' : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-stone-700 mb-1.5 flex items-center gap-1.5"><Package className="w-4 h-4 text-stone-400" /> Quantity (kg)</label>
            <input
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="w-full rounded-xl border border-stone-300 px-4 py-2.5 text-stone-800 focus:outline-none focus:ring-2 focus:ring-brand-500"
              placeholder="500"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-stone-700 mb-1.5 flex items-center gap-1.5"><IndianRupee className="w-4 h-4 text-stone-400" /> Expected Price (₹/kg)</label>
            <input
              type="number"
              value={expectedPrice}
              onChange={(e) => setExpectedPrice(e.target.value)}
              className="w-full rounded-xl border border-stone-300 px-4 py-2.5 text-stone-800 focus:outline-none focus:ring-2 focus:ring-brand-500"
              placeholder="28"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-stone-700 mb-1.5 flex items-center gap-1.5"><MapPin className="w-4 h-4 text-stone-400" /> Location</label>
            <select
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full rounded-xl border border-stone-300 px-4 py-2.5 text-stone-800 focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white"
            >
              {LOCATIONS.map((l) => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-stone-700 mb-1.5 flex items-center gap-1.5"><Calendar className="w-4 h-4 text-stone-400" /> Harvest Date</label>
            <input
              type="date"
              value={harvestDate}
              onChange={(e) => setHarvestDate(e.target.value)}
              className="w-full rounded-xl border border-stone-300 px-4 py-2.5 text-stone-800 focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-stone-700 mb-1.5 flex items-center gap-1.5"><Upload className="w-4 h-4 text-stone-400" /> Upload Crop Image</label>
          <button
            onClick={() => setImageUploaded(true)}
            className="w-full rounded-xl border-2 border-dashed border-stone-300 p-6 flex flex-col items-center gap-2 hover:border-brand-400 hover:bg-brand-50 transition-colors"
          >
            {imageUploaded ? (
              <>
                <img src={CROP_IMAGES[crop]} alt={crop} className="w-24 h-24 rounded-xl object-cover" />
                <span className="text-sm text-brand-600 font-medium">Image uploaded (demo)</span>
              </>
            ) : (
              <>
                <ImagePlus className="w-8 h-8 text-stone-400" />
                <span className="text-sm text-stone-500">Tap to upload a crop photo</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* STEP 2: Analyze button */}
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 rounded-full bg-brand-600 text-white flex items-center justify-center text-xs font-bold">2</div>
        <h2 className="font-bold text-stone-900">Analyze with AI</h2>
      </div>
      <button onClick={handleAnalyze} disabled={analyzing} className="btn-primary w-full text-base py-4 text-lg">
        {analyzing ? (
          <><Loader2 className="w-6 h-6 animate-spin" /> Analyzing crop quality...</>
        ) : (
          <><Sparkles className="w-6 h-6" /> Analyze with AI</>
        )}
      </button>

      {/* AI Loading state */}
      {analyzing && (
        <div className="card p-8 flex flex-col items-center gap-3">
          <div className="w-16 h-16 rounded-full bg-brand-50 flex items-center justify-center">
            <Loader2 className="w-8 h-8 text-brand-600 animate-spin" />
          </div>
          <p className="font-semibold text-stone-700">Analyzing crop quality...</p>
          <p className="text-sm text-stone-400">Checking quality, freshness, and market demand</p>
        </div>
      )}

      {/* STEP 3: AI Report */}
      {analysis && !analyzing && (
        <div className="space-y-4 animate-fade-in">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-brand-600 text-white flex items-center justify-center text-xs font-bold">3</div>
            <h2 className="font-bold text-stone-900">AI Crop Quality Report</h2>
          </div>

          <div className="card overflow-hidden">
            <div className="bg-gradient-to-r from-brand-600 to-brand-700 text-white p-4 flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              <p className="font-bold">AI Crop Quality Report</p>
              <span className="ml-auto badge bg-white/20 text-white">AI Demo / Prototype Result</span>
            </div>

            <div className="p-6 space-y-5">
              {/* Crop header */}
              <div className="flex items-center gap-4">
                <img src={analysis.image} alt={analysis.crop} className="w-20 h-20 rounded-xl object-cover" />
                <div>
                  <p className="text-lg font-bold text-stone-900">{analysis.crop}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <GradeBadge grade={analysis.grade} />
                    <span className="text-sm font-semibold text-stone-700">{analysis.qualityScore}/100 Quality Score</span>
                  </div>
                </div>
              </div>

              {/* Quality metrics */}
              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-xl bg-stone-50 p-3 text-center">
                  <p className="text-xs text-stone-500">Freshness</p>
                  <p className="font-bold text-brand-600 mt-1">{analysis.freshness}</p>
                </div>
                <div className="rounded-xl bg-stone-50 p-3 text-center">
                  <p className="text-xs text-stone-500">Defects</p>
                  <p className="font-bold text-stone-700 mt-1">{analysis.defects}</p>
                </div>
                <div className="rounded-xl bg-stone-50 p-3 text-center">
                  <p className="text-xs text-stone-500">Demand</p>
                  <div className="mt-1 flex justify-center"><DemandBadge level={analysis.demand} /></div>
                </div>
              </div>

              {/* Quality score bar */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <p className="text-sm font-semibold text-stone-600">Quality Score Breakdown</p>
                  <p className="text-sm font-bold text-stone-900">{analysis.qualityScore}/100</p>
                </div>
                <ProgressBar value={analysis.qualityScore} />
              </div>

              {/* Recommended price */}
              <div className="rounded-xl border border-brand-200 bg-brand-50 p-4">
                <p className="text-sm font-semibold text-brand-700 flex items-center gap-1.5">
                  <IndianRupee className="w-4 h-4" /> Recommended Selling Price
                </p>
                <p className="text-3xl font-extrabold text-stone-900 mt-1">
                  ₹{CROP_SUGGESTED_PRICES[analysis.crop].low} – ₹{CROP_SUGGESTED_PRICES[analysis.crop].high}
                  <span className="text-sm font-normal text-stone-500"> / kg</span>
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-xs font-semibold text-stone-600">Demand Level:</span>
                  <DemandBadge level={analysis.demand} />
                </div>
              </div>

              {/* Explanation */}
              <div className="rounded-xl bg-stone-50 p-4">
                <p className="text-sm text-stone-600 flex items-start gap-1.5">
                  <Info className="w-4 h-4 flex-shrink-0 mt-0.5 text-stone-400" />
                  Recommendation considers crop quality, location, market conditions and estimated demand.
                </p>
              </div>

              <div className="flex items-center gap-2 text-sm text-stone-400">
                <TrendingUp className="w-4 h-4" />
                This is a simulated AI result for the prototype.
              </div>

              {/* Publish button */}
              <button onClick={handlePublish} className="btn-primary w-full text-base py-4 text-lg">
                <CheckCircle2 className="w-6 h-6" /> Publish Listing
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
