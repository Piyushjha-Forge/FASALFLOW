import { Sprout, ShoppingCart, ArrowRight, ShieldCheck, Sparkles, IndianRupee, Users, Leaf } from 'lucide-react';
import { useApp } from '../store';
import { useI18n } from '../i18n';

const HERO_IMAGE = 'https://images.pexels.com/photos/11688197/pexels-photo-11688197.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

export default function Login() {
  const { setRole } = useApp();
  const { t } = useI18n();

  const features = [
    { icon: <Sparkles className="w-5 h-5" />, title: t('login.feature1Title'), desc: t('login.feature1Desc'), color: 'bg-brand-50 text-brand-600' },
    { icon: <IndianRupee className="w-5 h-5" />, title: t('login.feature2Title'), desc: t('login.feature2Desc'), color: 'bg-blue-50 text-blue-600' },
    { icon: <Users className="w-5 h-5" />, title: t('login.feature3Title'), desc: t('login.feature3Desc'), color: 'bg-amber-50 text-amber-600' },
    { icon: <ShieldCheck className="w-5 h-5" />, title: t('login.feature4Title'), desc: t('login.feature4Desc'), color: 'bg-red-50 text-red-600' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-stone-50">
      {/* Hero section */}
      <div className="relative min-h-[420px] flex items-center justify-center overflow-hidden">
        <img src={HERO_IMAGE} alt="Indian farmland" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60" />

        <div className="relative z-10 text-center px-6 py-16 max-w-2xl">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-brand-600 text-white mb-5 shadow-lg shadow-brand-600/30">
            <Leaf className="w-8 h-8" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">FASALFLOW</h1>
          <p className="text-xl font-semibold text-white/90 mt-3">"From Farm to Buyer, Direct."</p>
          <p className="text-white/70 mt-4 text-base max-w-lg mx-auto">{t('login.supportText')}</p>

          <div className="flex flex-col sm:flex-row gap-3 mt-8 justify-center">
            <button
              onClick={() => setRole('farmer')}
              className="inline-flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-700 text-white font-bold px-6 py-3.5 rounded-xl transition-colors shadow-lg shadow-brand-600/30"
            >
              <Sprout className="w-5 h-5" /> {t('login.farmer')}
            </button>
            <button
              onClick={() => setRole('buyer')}
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-stone-100 text-stone-900 font-bold px-6 py-3.5 rounded-xl transition-colors shadow-lg"
            >
              <ShoppingCart className="w-5 h-5" /> {t('login.buyer')}
            </button>
          </div>
        </div>
      </div>

      {/* Feature cards */}
      <div className="max-w-4xl mx-auto w-full px-6 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((f, i) => (
            <div key={i} className="card p-5">
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${f.color}`}>
                {f.icon}
              </div>
              <p className="font-bold text-stone-900 mt-3">{f.title}</p>
              <p className="text-sm text-stone-500 mt-1">{f.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex items-center justify-center gap-6 text-xs text-stone-400">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4" /> {t('login.securePayments')}
          </span>
          <span className="flex items-center gap-1.5">
            <Sparkles className="w-4 h-4" /> {t('login.aiGrading')}
          </span>
          <span>SIH Prototype</span>
        </div>
      </div>
    </div>
  );
}
