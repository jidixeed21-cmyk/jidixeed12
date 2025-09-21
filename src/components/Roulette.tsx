import React from 'react';
import { Percent, Gift, X } from 'lucide-react';

interface RouletteProps {
  isSpinning: boolean;
  onSpinComplete: () => void;
}

const rouletteItems = [
  { id: 1, text: '10%', type: 'discount', color: 'from-emerald-500 to-emerald-700' },
  { id: 2, text: 'Ничего', type: 'nothing', color: 'from-slate-600 to-slate-800' },
  { id: 3, text: '20%', type: 'discount', color: 'from-cyan-500 to-cyan-700' },
  { id: 4, text: 'Ничего', type: 'nothing', color: 'from-slate-600 to-slate-800' },
  { id: 5, text: '50%', type: 'discount', color: 'from-violet-500 to-violet-700' },
  { id: 6, text: 'Ничего', type: 'nothing', color: 'from-slate-600 to-slate-800' },
  { id: 7, text: '10%', type: 'discount', color: 'from-emerald-500 to-emerald-700' },
  { id: 8, text: 'Ничего', type: 'nothing', color: 'from-slate-600 to-slate-800' },
  { id: 9, text: '20%', type: 'discount', color: 'from-cyan-500 to-cyan-700' },
  { id: 10, text: 'Ничего', type: 'nothing', color: 'from-slate-600 to-slate-800' },
  { id: 11, text: '10%', type: 'discount', color: 'from-emerald-500 to-emerald-700' },
  { id: 12, text: 'Ничего', type: 'nothing', color: 'from-slate-600 to-slate-800' },
];

const Roulette: React.FC<RouletteProps> = ({ isSpinning }) => {
  return (
    <div className="relative">
      {/* Roulette Container */}
      <div className="bg-white/5 backdrop-blur-lg rounded-3xl p-8 border border-white/10 shadow-2xl">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-800/80 to-slate-900/80 p-4 border border-white/5">
          {/* Indicator Arrow */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 z-20">
            <div className="w-0 h-0 border-l-6 border-r-6 border-b-10 border-l-transparent border-r-transparent border-b-violet-400 drop-shadow-lg filter drop-shadow-[0_0_8px_rgba(139,92,246,0.6)]"></div>
          </div>
          
          {/* Spinning Items Container */}
          <div 
            className={`flex ${
              isSpinning ? 'animate-spin-roulette-smooth' : ''
            }`}
          >
            {/* Duplicate items for seamless animation */}
            {[...rouletteItems, ...rouletteItems, ...rouletteItems].map((item, index) => (
              <div
                key={`${item.id}-${index}`}
                className={`flex-shrink-0 w-32 h-24 mx-1 rounded-xl bg-gradient-to-br ${item.color} shadow-lg flex flex-col items-center justify-center border border-white/10 backdrop-blur-sm`}
              >
                {item.type === 'discount' ? (
                  <>
                    <Percent className="w-6 h-6 text-white mb-1" />
                    <span className="text-xl font-bold text-white">{item.text}</span>
                  </>
                ) : (
                  <>
                    <X className="w-6 h-6 text-white mb-1" />
                    <span className="text-sm font-semibold text-white text-center leading-tight">
                      {item.text}
                    </span>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
        
        {/* Decorative Elements */}
        <div className="flex justify-between items-center mt-6">
          <div className="flex gap-2">
            {[1, 2, 3].map((i) => (
              <div 
                key={i}
                className={`w-3 h-3 rounded-full ${
                  isSpinning ? 'bg-violet-400 animate-pulse' : 'bg-slate-500'
                }`}
              ></div>
            ))}
          </div>
          
          <div className="text-gray-400 text-sm font-medium">
            {isSpinning ? 'Крутим...' : 'Готов к запуску'}
          </div>
          
          <div className="flex gap-2">
            {[1, 2, 3].map((i) => (
              <div 
                key={i}
                className={`w-3 h-3 rounded-full ${
                  isSpinning ? 'bg-violet-400 animate-pulse' : 'bg-slate-500'
                }`}
                style={{ animationDelay: `${i * 0.2}s` }}
              ></div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Glow Effect */}
      {isSpinning && (
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-violet-400/30 to-purple-400/30 animate-pulse -z-10 blur-xl"></div>
      )}
    </div>
  );
};

export default Roulette;