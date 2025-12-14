import React from 'react';
import { ITINERARY } from '../data';
import { ArrowLeft, Clock, MapPin, Car, Utensils, Camera, ShoppingBag, CloudRain, ShieldAlert, BedDouble } from 'lucide-react';

interface DayDetailProps {
  dayId: number;
  onBack: () => void;
}

const DayDetail: React.FC<DayDetailProps> = ({ dayId, onBack }) => {
  const day = ITINERARY.find(d => d.id === dayId);

  if (!day) return <div>Day not found</div>;

  const getIcon = (type: string) => {
    switch (type) {
      case 'transport': return <Car className="w-4 h-4" />;
      case 'food': return <Utensils className="w-4 h-4" />;
      case 'photo': return <Camera className="w-4 h-4" />;
      case 'shopping': return <ShoppingBag className="w-4 h-4" />;
      case 'hotel': return <BedDouble className="w-4 h-4" />;
      default: return <MapPin className="w-4 h-4" />;
    }
  };

  const getTypeColor = (type: string) => {
     switch (type) {
      case 'transport': return 'text-indigo-500 bg-indigo-50 border-indigo-100';
      case 'food': return 'text-orange-500 bg-orange-50 border-orange-100';
      case 'hotel': return 'text-purple-500 bg-purple-50 border-purple-100';
      case 'shopping': return 'text-pink-500 bg-pink-50 border-pink-100';
      default: return 'text-emerald-500 bg-emerald-50 border-emerald-100';
    }
  };

  const handleMapClick = (location?: string) => {
    if (location) {
      window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location)}`, '_blank');
    }
  };

  return (
    <div className="bg-white min-h-screen pb-24">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-white/90 backdrop-blur-md border-b border-gray-100">
        <div className="px-4 py-3 flex items-center space-x-3">
            <button onClick={onBack} className="p-2 -ml-2 rounded-full active:bg-gray-100 text-gray-600">
            <ArrowLeft className="w-6 h-6" />
            </button>
            <div>
                <h1 className="text-lg font-bold text-gray-900 leading-tight">{day.title}</h1>
                <p className="text-xs text-gray-500">{day.date} {day.weekday} • {day.subtitle}</p>
            </div>
        </div>
      </div>

      <div className="p-4 space-y-8">
        
        {/* Strategy Section */}
        {day.strategy && (
          <div className="bg-slate-900 text-slate-200 p-5 rounded-2xl shadow-lg ring-1 ring-slate-700">
            <div className="flex items-center space-x-2 mb-3 text-yellow-400">
              <ShieldAlert className="w-5 h-5" />
              <h3 className="font-bold tracking-wide text-sm uppercase">CEO Logic 戰略</h3>
            </div>
            <ul className="space-y-2">
              {day.strategy.points.map((point, idx) => (
                <li key={idx} className="flex items-start space-x-2 text-sm leading-relaxed opacity-90">
                  <span className="text-yellow-500 mt-1">•</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Timeline */}
        <div className="relative border-l-2 border-gray-100 ml-3 space-y-8">
          {day.timeline.map((item, idx) => (
            <div key={idx} className="relative pl-6">
              <div className={`absolute -left-[9px] top-1 w-4 h-4 rounded-full border-2 border-white shadow-sm ${getTypeColor(item.type).split(' ')[1].replace('bg-', 'bg-')}`}></div>
              
              <div className="flex flex-col items-start">
                <span className="text-xs font-bold text-gray-400 mb-1 flex items-center bg-gray-50 px-2 py-0.5 rounded-full">
                    <Clock className="w-3 h-3 mr-1" />
                    {item.time}
                </span>
                
                <div 
                    onClick={() => handleMapClick(item.location)}
                    className={`w-full bg-white border border-gray-100 rounded-xl p-4 shadow-sm ${item.location ? 'active:bg-gray-50' : ''}`}
                >
                    <div className="flex justify-between items-start">
                        <div>
                            <h4 className="font-bold text-gray-900 text-lg mb-1">{item.title}</h4>
                            {item.description && <p className="text-gray-600 text-sm leading-relaxed mb-2">{item.description}</p>}
                            {item.note && <p className="text-xs text-red-500 font-medium bg-red-50 inline-block px-2 py-1 rounded-md">{item.note}</p>}
                        </div>
                        <div className={`p-2 rounded-full ${getTypeColor(item.type)}`}>
                            {getIcon(item.type)}
                        </div>
                    </div>
                    
                    {item.location && (
                        <div className="mt-3 pt-3 border-t border-gray-50 flex items-center text-blue-600 text-xs font-medium">
                            <MapPin className="w-3 h-3 mr-1" />
                            導航至 {item.location}
                        </div>
                    )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Rain Plan */}
        {day.rainPlan && (
          <div className="bg-blue-50 border border-blue-100 rounded-2xl p-5">
            <div className="flex items-center space-x-2 mb-4 text-blue-700">
              <CloudRain className="w-5 h-5" />
              <h3 className="font-bold">{day.rainPlan.title}</h3>
            </div>
            <div className="space-y-3">
              {day.rainPlan.options.map((opt, idx) => (
                <div key={idx} className="bg-white p-3 rounded-lg shadow-sm border border-blue-100/50">
                  <span className="block font-bold text-gray-900 text-sm mb-1">{opt.name}</span>
                  <p className="text-gray-600 text-xs">{opt.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DayDetail;
