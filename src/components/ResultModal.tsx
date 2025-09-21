import React from 'react';
import { Gift, MessageCircle, Clock, X, Frown } from 'lucide-react';

interface SpinResult {
  prize: string;
  type: 'discount' | 'nothing';
  percentage?: number;
}

interface ResultModalProps {
  result: SpinResult;
  onClose: () => void;
}

const ResultModal: React.FC<ResultModalProps> = ({ result, onClose }) => {
  const handleContactOwner = () => {
    // Замените 'yourusername' на ваш реальный Telegram username
    window.open('https://t.me/JIDIXEED', '_blank');
  };

  const isWin = result.type === 'discount';

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fadeIn">
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl p-8 max-w-md w-full shadow-2xl transform animate-slideUp border border-white/10">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 bg-slate-700 hover:bg-slate-600 rounded-full flex items-center justify-center transition-colors"
        >
          <X className="w-4 h-4 text-gray-300" />
        </button>

        {isWin ? (
          // Win State
          <>
            {/* Celebration Icon */}
            <div className="text-center mb-6">
              <div className="relative inline-flex">
                <div className="w-24 h-24 bg-gradient-to-r from-violet-500 to-purple-600 rounded-full flex items-center justify-center shadow-2xl animate-bounce shadow-violet-500/50">
                  <Gift className="w-12 h-12 text-white" />
                </div>
                {/* Sparkles */}
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-violet-400 rounded-full animate-ping"></div>
                <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-purple-400 rounded-full animate-ping animation-delay-500"></div>
              </div>
            </div>

            {/* Win Message */}
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-white mb-3">
                Поздравляем! 🎉
              </h2>
              <p className="text-lg text-gray-300 mb-2">
                Вы выиграли скидку
              </p>
              <div className="text-5xl font-black text-transparent bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text">
                {result.percentage}%
              </div>
            </div>

            {/* Time Warning */}
            <div className="bg-gradient-to-r from-amber-900/30 to-orange-900/30 border border-amber-500/30 rounded-2xl p-4 mb-6 backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-amber-400" />
                <div className="text-amber-200">
                  <p className="font-semibold text-sm">Внимание!</p>
                  <p className="text-xs">Скидка действует 24 часа</p>
                </div>
              </div>
            </div>

            {/* Contact Button */}
            <button
              onClick={handleContactOwner}
              className="w-full bg-gradient-to-r from-violet-600 to-purple-700 hover:from-violet-700 hover:to-purple-800 text-white font-semibold py-4 px-6 rounded-2xl transition-all duration-300 transform hover:scale-105 hover:shadow-xl hover:shadow-violet-500/25 flex items-center justify-center gap-3"
            >
              <MessageCircle className="w-5 h-5" />
              Написать в Telegram
            </button>
            
            <p className="text-center text-gray-400 text-sm mt-3">
              Нажмите, чтобы получить промокод
            </p>
          </>
        ) : (
          // Lose State
          <>
            {/* Sad Icon */}
            <div className="text-center mb-6">
              <div className="w-24 h-24 bg-gradient-to-r from-slate-600 to-slate-700 rounded-full flex items-center justify-center shadow-2xl mx-auto">
                <Frown className="w-12 h-12 text-white" />
              </div>
            </div>

            {/* Lose Message */}
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-white mb-3">
                Не повезло 😔
              </h2>
              <p className="text-lg text-gray-300 mb-4">
                На этот раз ничего не выпало
              </p>
              <p className="text-sm text-gray-400">
                Попробуйте еще раз через неделю!
              </p>
            </div>

            {/* Encouragement */}
            <div className="bg-gradient-to-r from-slate-800/50 to-slate-700/50 border border-slate-600/30 rounded-2xl p-4 mb-6 backdrop-blur-sm">
              <p className="text-center text-gray-300 text-sm">
                💡 В следующий раз обязательно повезет!<br/>
                Следите за обновлениями в нашем канале
              </p>
            </div>
          </>
        )}

        {/* Close Button */}
        <button
          onClick={onClose}
          className="w-full mt-4 bg-slate-700 hover:bg-slate-600 text-gray-300 font-medium py-3 px-6 rounded-2xl transition-colors"
        >
          Закрыть
        </button>
      </div>
    </div>
  );
};

export default ResultModal;