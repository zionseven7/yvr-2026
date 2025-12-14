import React, { useState, useEffect } from 'react';
import { TRIP_START_DATE, ITINERARY } from '../data';
import { Calendar, Map, CloudRain, Clock, ChevronRight } from 'lucide-react';

interface DashboardProps {
  onNavigate: (view: string, dayId?: number) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  const [timeLeft, setTimeLeft] = useState<{ days: number; hours: number; minutes: number }>({ days: 0, hours: 0, minutes: 0 });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = +new Date(TRIP_START_DATE) - +new Date();
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0 });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 60000);
    return () => clearInterval(timer);
  }, []);

  const todayStr = new Date().toLocaleDateString('zh-TW', { month: 'numeric', day: 'numeric' });

  return (
    <div className="space-y-6 pb-24 px-4 pt-6">
      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Vancouver 2025</h2>
          <h1 className="text-3xl font-bold text-gray-900">旅程總覽</h1>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-500">今日</p>
          <p className="text-xl font-bold text-blue-600">{todayStr}</p>
        </div>
      </div>

      {/* Countdown Card */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-6 text-white shadow-lg transform transition active:scale-95 duration-200">
        <div className="flex items-center space-x-2 mb-4 opacity-90">
          <Clock className="w-5 h-5" />
          <span className="text-sm font-medium">距離出發</span>
        </div>
        <div className="flex justify-between items-end">
          <div className="text-center">
            <span className="block text-4xl font-bold">{timeLeft.days}</span>
            <span className="text-xs opacity-80">天</span>
          </div>
          <div className="text-center">
            <span className="block text-4xl font-bold">{timeLeft.hours}</span>
            <span className="text-xs opacity-80">時</span>
          </div>
          <div className="text-center">
            <span className="block text-4xl font-bold">{timeLeft.minutes}</span>
            <span className="text-xs opacity-80">分</span>
          </div>
        </div>
      </div>

      {/* Quick Navigation Grid */}
      <div className="grid grid-cols-2 gap-4">
        <button 
          onClick={() => onNavigate('itinerary')}
          className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col items-start space-y-3 active:bg-gray-50 transition"
        >
          <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg">
            <Calendar className="w-6 h-6" />
          </div>
          <div className="text-left">
            <span className="block font-bold text-gray-900">每日行程</span>
            <span className="text-xs text-gray-500">8 天全記錄</span>
          </div>
        </button>

        <button 
           onClick={() => window.open('https://www.google.com/maps/search/?api=1&query=Vancouver', '_blank')}
           className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col items-start space-y-3 active:bg-gray-50 transition"
        >
          <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg">
            <Map className="w-6 h-6" />
          </div>
          <div className="text-left">
            <span className="block font-bold text-gray-900">地圖導覽</span>
            <span className="text-xs text-gray-500">Google Maps 整合</span>
          </div>
        </button>
      </div>

      {/* Next Up / Highlights */}
      <div>
        <h3 className="text-lg font-bold text-gray-900 mb-3">重點行程速覽</h3>
        <div className="space-y-3">
          {ITINERARY.slice(1, 4).map((day) => (
            <div 
              key={day.id} 
              onClick={() => onNavigate('day', day.id)}
              className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between active:bg-gray-50 transition cursor-pointer"
            >
              <div className="flex items-center space-x-4">
                <div className="bg-gray-100 w-12 h-12 rounded-lg flex flex-col items-center justify-center text-gray-600">
                  <span className="text-xs font-bold">{day.date}</span>
                  <span className="text-[10px] uppercase">{day.weekday}</span>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">{day.title}</h4>
                  <p className="text-xs text-gray-500 truncate max-w-[180px]">{day.subtitle}</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-300" />
            </div>
          ))}
        </div>
      </div>
      
      {/* Weather / Rain Plan Teaser */}
      <div className="bg-slate-800 rounded-xl p-4 text-slate-200 flex items-center justify-between">
        <div className="flex items-center space-x-3">
            <CloudRain className="w-6 h-6 text-blue-300" />
            <div>
                <p className="font-bold text-white">雨備方案</p>
                <p className="text-xs text-slate-400">已為下雨天準備好 B 計畫</p>
            </div>
        </div>
        <button onClick={() => onNavigate('itinerary')} className="text-xs bg-slate-700 hover:bg-slate-600 px-3 py-1.5 rounded-full transition">
            查看詳情
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
