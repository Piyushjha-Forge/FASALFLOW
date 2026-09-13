import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { Role, Listing, Order, Delivery } from './types';
import { INITIAL_LISTINGS, INITIAL_ORDERS, INITIAL_DELIVERIES } from './data';

type Screen =
  | 'login'
  | 'dashboard'
  | 'list-crop'
  | 'my-listings'
  | 'marketplace'
  | 'demand-map'
  | 'orders'
  | 'analytics'
  | 'profile'
  | 'favorites'
  | 'order-tracking'
  | 'buyer-detail'
  | 'complaints'
  | 'voice-assistant'
  | 'logistics'
  | 'payments'
  | 'demand-forecast';

interface AppState {
  role: Role;
  screen: Screen;
  selectedListingId: string | null;
  selectedOrderId: string | null;
  listings: Listing[];
  orders: Order[];
  deliveries: Delivery[];
  favorites: string[];
  setRole: (role: Role) => void;
  navigate: (screen: Screen) => void;
  selectListing: (id: string) => void;
  selectOrder: (id: string) => void;
  addListing: (listing: Listing) => void;
  updateListing: (id: string, patch: Partial<Listing>) => void;
  addOrder: (order: Order) => void;
  updateOrder: (id: string, patch: Partial<Order>) => void;
  addDelivery: (delivery: Delivery) => void;
  updateDelivery: (id: string, patch: Partial<Delivery>) => void;
  toggleFavorite: (id: string) => void;
  logout: () => void;
}

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [role, setRoleState] = useState<Role>(null);
  const [screen, setScreen] = useState<Screen>('login');
  const [selectedListingId, setSelectedListingId] = useState<string | null>(null);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [listings, setListings] = useState<Listing[]>(INITIAL_LISTINGS);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [deliveries, setDeliveries] = useState<Delivery[]>(INITIAL_DELIVERIES);
  const [favorites, setFavorites] = useState<string[]>(['l3', 'l5']);

  const setRole = useCallback((r: Role) => {
    setRoleState(r);
    setScreen(r === 'farmer' ? 'dashboard' : r === 'buyer' ? 'marketplace' : 'login');
  }, []);

  const navigate = useCallback((s: Screen) => {
    setScreen(s);
  }, []);

  const selectListing = useCallback((id: string) => {
    setSelectedListingId(id);
  }, []);

  const selectOrder = useCallback((id: string) => {
    setSelectedOrderId(id);
  }, []);

  const addListing = useCallback((listing: Listing) => {
    setListings((prev) => [listing, ...prev]);
  }, []);

  const updateListing = useCallback((id: string, patch: Partial<Listing>) => {
    setListings((prev) => prev.map((l) => (l.id === id ? { ...l, ...patch } : l)));
  }, []);

  const addOrder = useCallback((order: Order) => {
    setOrders((prev) => [order, ...prev]);
  }, []);

  const updateOrder = useCallback((id: string, patch: Partial<Order>) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, ...patch } : o)));
  }, []);

  const addDelivery = useCallback((delivery: Delivery) => {
    setDeliveries((prev) => [delivery, ...prev]);
  }, []);

  const updateDelivery = useCallback((id: string, patch: Partial<Delivery>) => {
    setDeliveries((prev) => prev.map((d) => (d.id === id ? { ...d, ...patch } : d)));
  }, []);

  const toggleFavorite = useCallback((id: string) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]));
  }, []);

  const logout = useCallback(() => {
    setRoleState(null);
    setScreen('login');
    setSelectedListingId(null);
    setSelectedOrderId(null);
  }, []);

  return (
    <AppContext.Provider
      value={{
        role,
        screen,
        selectedListingId,
        selectedOrderId,
        listings,
        orders,
        deliveries,
        favorites,
        setRole,
        navigate,
        selectListing,
        selectOrder,
        addListing,
        updateListing,
        addOrder,
        updateOrder,
        addDelivery,
        updateDelivery,
        toggleFavorite,
        logout,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
