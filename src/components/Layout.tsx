import { useState, type ReactNode } from 'react';
import {
  LayoutDashboard,
  Package,
  Store,
  MapPin,
  ClipboardList,
  BarChart3,
  User,
  ShoppingBag,
  Heart,
  Sprout,
  LogOut,
  Menu,
  X,
  MessageSquare,
  Mic,
  Languages,
  Leaf,
  Truck,
} from 'lucide-react';
import { useApp } from '../store';
import { useI18n } from '../i18n';

type NavItem = { id: string; labelKey: string; icon: ReactNode };

const FARMER_NAV: NavItem[] = [
  { id: 'dashboard', labelKey: 'nav.dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
  { id: 'my-listings', labelKey: 'nav.myListings', icon: <Package className="w-5 h-5" /> },
  { id: 'list-crop', labelKey: 'nav.listCrop', icon: <Sprout className="w-5 h-5" /> },
  { id: 'marketplace', labelKey: 'nav.marketplace', icon: <Store className="w-5 h-5" /> },
  { id: 'demand-map', labelKey: 'nav.demandMap', icon: <MapPin className="w-5 h-5" /> },
  { id: 'orders', labelKey: 'nav.orders', icon: <ClipboardList className="w-5 h-5" /> },
  { id: 'logistics', labelKey: 'nav.logistics', icon: <Truck className="w-5 h-5" /> },
  { id: 'analytics', labelKey: 'nav.analytics', icon: <BarChart3 className="w-5 h-5" /> },
  { id: 'voice-assistant', labelKey: 'nav.voiceAssistant', icon: <Mic className="w-5 h-5" /> },
  { id: 'complaints', labelKey: 'nav.complaints', icon: <MessageSquare className="w-5 h-5" /> },
  { id: 'profile', labelKey: 'nav.profile', icon: <User className="w-5 h-5" /> },
];

const BUYER_NAV: NavItem[] = [
  { id: 'marketplace', labelKey: 'nav.marketplace', icon: <Store className="w-5 h-5" /> },
  { id: 'orders', labelKey: 'nav.orders', icon: <ClipboardList className="w-5 h-5" /> },
  { id: 'logistics', labelKey: 'nav.logistics', icon: <Truck className="w-5 h-5" /> },
  { id: 'favorites', labelKey: 'nav.favorites', icon: <Heart className="w-5 h-5" /> },
  { id: 'profile', labelKey: 'nav.profile', icon: <User className="w-5 h-5" /> },
];

function LangToggle() {
  const { lang, toggleLang } = useI18n();
  return (
    <button
      onClick={toggleLang}
      className="flex items-center gap-1.5 rounded-lg border border-stone-200 px-2.5 py-1.5 text-sm font-semibold text-stone-600 hover:bg-stone-50 transition-colors"
      title={lang === 'en' ? 'हिन्दी' : 'English'}
    >
      <Languages className="w-4 h-4" />
      {lang === 'en' ? 'EN' : 'हि'}
    </button>
  );
}

export default function Layout({ children }: { children: ReactNode }) {
  const { role, screen, navigate, logout } = useApp();
  const { t } = useI18n();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = role === 'farmer' ? FARMER_NAV : BUYER_NAV;

  const handleNav = (id: string) => {
    navigate(id as never);
    setMobileOpen(false);
  };

  return (
    <div className="min-h-screen bg-stone-50 flex">
      {/* Sidebar - desktop */}
      <aside className="hidden md:flex w-64 flex-col bg-white border-r border-stone-200 fixed h-screen">
        <div className="p-5 border-b border-stone-200">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-brand-600 text-white flex items-center justify-center">
              <Leaf className="w-5 h-5" />
            </div>
            <div>
              <p className="font-extrabold text-stone-900 leading-none tracking-tight">FASALFLOW</p>
              <p className="text-xs text-stone-400 mt-0.5">{role === 'farmer' ? t('role.farmer') : t('role.buyer')}</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {navItems.map((item, idx) => (
            <button
              key={`${item.id}-${idx}`}
              onClick={() => handleNav(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                screen === item.id
                  ? 'bg-brand-50 text-brand-700'
                  : 'text-stone-600 hover:bg-stone-50'
              }`}
            >
              {item.icon}
              {t(item.labelKey)}
            </button>
          ))}
        </nav>

        <div className="p-3 border-t border-stone-200 space-y-2">
          <LangToggle />
          <button
            onClick={logout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-stone-600 hover:bg-red-50 hover:text-red-600 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            {t('nav.switchRole')}
          </button>
        </div>
      </aside>

      {/* Mobile header */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-30 bg-white border-b border-stone-200 px-4 h-14 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-brand-600 text-white flex items-center justify-center">
            <Leaf className="w-4.5 h-4.5" />
          </div>
          <span className="font-extrabold text-stone-900 tracking-tight">FASALFLOW</span>
        </div>
        <div className="flex items-center gap-2">
          <LangToggle />
          <button onClick={() => setMobileOpen(!mobileOpen)} className="p-2 -mr-2 text-stone-600">
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile nav drawer */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-20 bg-black/30" onClick={() => setMobileOpen(false)}>
          <div className="absolute top-14 left-0 right-0 bg-white border-b border-stone-200 shadow-lg animate-fade-in" onClick={(e) => e.stopPropagation()}>
            <nav className="p-3 space-y-1">
              {navItems.map((item, idx) => (
                <button
                  key={`${item.id}-${idx}`}
                  onClick={() => handleNav(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-colors ${
                    screen === item.id ? 'bg-brand-50 text-brand-700' : 'text-stone-600 hover:bg-stone-50'
                  }`}
                >
                  {item.icon}
                  {t(item.labelKey)}
                </button>
              ))}
              <button
                onClick={() => { logout(); setMobileOpen(false); }}
                className="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium text-stone-600 hover:bg-red-50 hover:text-red-600 transition-colors"
              >
                <LogOut className="w-5 h-5" />
                {t('nav.switchRole')}
              </button>
            </nav>
          </div>
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 md:ml-64 pt-14 md:pt-0">
        <main className="p-4 md:p-8 max-w-6xl mx-auto">{children}</main>
      </div>

      {/* Bottom nav - mobile */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-white border-t border-stone-200 flex items-center justify-around px-2 h-16">
        {navItems.slice(0, 5).map((item, idx) => (
          <button
            key={`${item.id}-${idx}`}
            onClick={() => handleNav(item.id)}
            className={`flex flex-col items-center gap-0.5 px-2 py-1.5 rounded-lg transition-colors ${
              screen === item.id ? 'text-brand-600' : 'text-stone-400'
            }`}
          >
            {item.icon}
            <span className="text-[10px] font-medium">{t(item.labelKey)}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
