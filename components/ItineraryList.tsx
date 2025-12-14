import React from 'react';
import { ITINERARY } from '../data';
import { ArrowLeft, ChevronRight, Zap } from 'lucide-react';

interface ItineraryListProps {
  onNavigate: (view: string, dayId?: number) => void;
  onBack: () => void;
}

const ItineraryList: React.FC<ItineraryListProps> = ({ onNavigate, onBack }) => {
  return (
    <div className="bg-gray-50 min-h-screen pb-24">
      <div className="bg-white sticky top-0 z-10 px-4 py-4 border-b border-gray-100 flex items-center space-x-3">
        <button onClick={onBack} className="p-2 -ml-2 rounded-full active:bg-gray-100 text-gray-600">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-xl font-bold text-gray-900">每日行程表</h1>
      </div>

      <div className="p-4 space-y-4">
        {ITINERARY.map((day, index) => (
          <div 
            key={day.id}
            onClick={() => onNavigate('day', day.id)}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden active:scale-[0.98] transition-transform duration-200 cursor-pointer"
          >
            <div className="flex">
               <div className={`w-1.5 ${index === 0 ? 'bg-yellow-400' : 'bg-blue-500'}`}></div>
               <div className="p-5 flex-1 flex justify-between items-center">
                  <div>
                    <div className="flex items-center space-x-2 mb-1">
                        <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md">{day.date} {day.weekday}</span>
                        {index === 0 && <span className="text-xs font-bold text-yellow-700 bg-yellow-100 px-2 py-0.5 rounded-md flex items-center"><Zap className="w-3 h-3 mr-1"/> 戰略登陸</span>}
                    </div>
                    <h3 className="text-lg font-bold text-gray-900">{day.title}</h3>
                    <p className="text-sm text-gray-500 mt-1">{day.subtitle}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-300" />
               </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ItineraryList;
