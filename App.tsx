import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import ItineraryList from './components/ItineraryList';
import DayDetail from './components/DayDetail';
import { Home, List, Map } from 'lucide-react';

type ViewState = 'home' | 'itinerary' | 'day';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('home');
  const [selectedDayId, setSelectedDayId] = useState<number | undefined>(undefined);

  const navigate = (newView: string, dayId?: number) => {
    if (newView === 'day' && dayId !== undefined) {
      setSelectedDayId(dayId);
      setView('day');
    } else {
      setView(newView as ViewState);
    }
    window.scrollTo(0, 0);
  };

  const renderView = () => {
    switch (view) {
      case 'home':
        return <Dashboard onNavigate={navigate} />;
      case 'itinerary':
        return <ItineraryList onNavigate={navigate} onBack={() => setView('home')} />;
      case 'day':
        return <DayDetail dayId={selectedDayId!} onBack={() => setView('itinerary')} />;
      default:
        return <Dashboard onNavigate={navigate} />;
    }
  };

  return (
    <div className="max-w-md mx-auto min-h-screen bg-gray-50 shadow-2xl relative">
      <div className="min-h-screen">
        {renderView()}
      </div>

      {/* Bottom Tab Bar - iOS Style */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-lg border-t border-gray-200 safe-bottom">
        <div className="max-w-md mx-auto flex justify-around items-center h-16">
          <button 
            onClick={() => setView('home')}
            className={`flex flex-col items-center justify-center w-1/3 h-full space-y-1 ${view === 'home' ? 'text-blue-600' : 'text-gray-400'}`}
          >
            <Home className="w-6 h-6" />
            <span className="text-[10px] font-medium">總覽</span>
          </button>
          
          <button 
            onClick={() => setView('itinerary')}
            className={`flex flex-col items-center justify-center w-1/3 h-full space-y-1 ${view === 'itinerary' || view === 'day' ? 'text-blue-600' : 'text-gray-400'}`}
          >
            <List className="w-6 h-6" />
            <span className="text-[10px] font-medium">行程</span>
          </button>

          <button 
            onClick={() => window.open('https://www.google.com/maps/search/?api=1&query=Vancouver', '_blank')}
            className="flex flex-col items-center justify-center w-1/3 h-full space-y-1 text-gray-400 active:text-blue-600"
          >
            <Map className="w-6 h-6" />
            <span className="text-[10px] font-medium">地圖</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;
