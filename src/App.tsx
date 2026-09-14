import { AppProvider, useApp } from './store';
import { I18nProvider } from './i18n';
import Login from './components/Login';
import Layout from './components/Layout';
import FarmerDashboard from './components/farmer/FarmerDashboard';
import ListCrop from './components/farmer/ListCrop';
import MyListings from './components/farmer/MyListings';
import DemandMap from './components/farmer/DemandMap';
import FarmerOrders from './components/farmer/FarmerOrders';
import FarmerAnalytics from './components/farmer/FarmerAnalytics';
import FarmerProfile from './components/farmer/FarmerProfile';
import Complaints from './components/farmer/Complaints';
import VoiceAssistant from './components/farmer/VoiceAssistant';
import Logistics from './components/farmer/Logistics';
import BuyerMarketplace from './components/buyer/BuyerMarketplace';
import BuyerDetail from './components/buyer/BuyerDetail';
import BuyerOrders from './components/buyer/BuyerOrders';
import BuyerFavorites from './components/buyer/BuyerFavorites';
import BuyerProfile from './components/buyer/BuyerProfile';

function Screens() {
  const { role, screen } = useApp();

  if (!role) return <Login />;

  const renderScreen = () => {
    if (role === 'farmer') {
      switch (screen) {
        case 'dashboard': return <FarmerDashboard />;
        case 'list-crop': return <ListCrop />;
        case 'my-listings': return <MyListings />;
        case 'marketplace': return <MyListings />;
        case 'demand-map': return <DemandMap />;
        case 'orders': return <FarmerOrders />;
        case 'logistics': return <Logistics />;
        case 'analytics': return <FarmerAnalytics />;
        case 'profile': return <FarmerProfile />;
        case 'complaints': return <Complaints />;
        case 'voice-assistant': return <VoiceAssistant />;
        default: return <FarmerDashboard />;
      }
    } else {
      switch (screen) {
        case 'marketplace': return <BuyerMarketplace />;
        case 'buyer-detail': return <BuyerDetail />;
        case 'orders': return <BuyerOrders />;
        case 'logistics': return <Logistics />;
        case 'favorites': return <BuyerFavorites />;
        case 'profile': return <BuyerProfile />;
        default: return <BuyerMarketplace />;
      }
    }
  };

  return <Layout>{renderScreen()}</Layout>;
}

export default function App() {
  return (
    <I18nProvider>
      <AppProvider>
        <Screens />
      </AppProvider>
    </I18nProvider>
  );
}
